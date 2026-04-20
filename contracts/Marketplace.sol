// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract MarketplaceSecondHand {

    // ==========================================
    // VARIABILE DE STARE
    // ==========================================

    address public owner;
    bool public pauzat = false;
    bool private locked = false;
    uint public numarProduse = 0;

    enum Status { Disponibil, Cumparat, Trimis, Livrat, Returnat, Expirat }

    struct Produs {
        uint id;
        string nume;
        string marime;
        uint pret;
        string pozaURL;
        address payable vanzator;
        address payable cumparator;
        Status status;
        string awb;
        uint deadline;
        uint listatLa;
        uint expiraLa;
    }

    mapping(uint => Produs) public produse;
    mapping(address => uint) public balante;
    mapping(address => uint) public numarListariPeAdresa;
    mapping(address => uint) public ultimaActiune;

    // ==========================================
    // EVENIMENTE
    // ==========================================

    event ProdusListat(uint id, address vanzator, uint pret);
    event ProdusCumparat(uint id, address cumparator, uint pret);
    event ProdusTrimis(uint id, string awb);
    event ProdusLivrat(uint id, address vanzator, uint suma);
    event BaniReturnati(uint id, address cumparator, uint suma);
    event SoldRetras(address utilizator, uint suma);

    // ==========================================
    // MODIFIERS
    // ==========================================

    modifier doarOwner() {
        require(msg.sender == owner, "Doar proprietarul poate face asta!");
        _;
    }

    modifier candActiv() {
        require(!pauzat, "Contractul este pauzat!");
        _;
    }

    modifier noReentrancy() {
        require(!locked, "Reentrancy detectata!");
        locked = true;
        _;
        locked = false;
    }

    modifier rateLimit() {
        _;
    }

    modifier produsExista(uint id) {
        require(id < numarProduse, "Produsul nu exista!");
        _;
    }

    // ==========================================
    // CONSTRUCTOR
    // ==========================================

    constructor() {
        owner = msg.sender;
    }

    // ==========================================
    // FUNCTII VANZATOR
    // ==========================================

    function listeazaProdus(
        string memory _nume,
        string memory _marime,
        uint _pret,
        string memory _pozaURL
    ) public candActiv rateLimit {
        require(_pret > 0, "Pretul trebuie sa fie mai mare ca 0!");
        require(_pret <= 100 ether, "Pretul este prea mare!");
        require(bytes(_nume).length > 0, "Numele nu poate fi gol!");
        require(bytes(_nume).length <= 100, "Numele este prea lung!");
        require(bytes(_marime).length > 0, "Marimea nu poate fi goala!");
        require(bytes(_pozaURL).length >= 10, "URL invalid!");
        require(bytes(_pozaURL).length <= 500, "URL prea lung!");
        require(numarListariPeAdresa[msg.sender] < 50, "Prea multe produse listate!");

        produse[numarProduse] = Produs({
            id: numarProduse,
            nume: _nume,
            marime: _marime,
            pret: _pret,
            pozaURL: _pozaURL,
            vanzator: payable(msg.sender),
            cumparator: payable(address(0)),
            status: Status.Disponibil,
            awb: "",
            deadline: 0,
            listatLa: block.timestamp,
            expiraLa: block.timestamp + 90 days
        });

        numarListariPeAdresa[msg.sender]++;
        emit ProdusListat(numarProduse, msg.sender, _pret);
        numarProduse++;
    }

    function marcheazaTrimis(uint id, string memory _awb)
        public candActiv produsExista(id)
    {
        Produs storage p = produse[id];
        require(msg.sender == p.vanzator, "Nu esti vanzatorul!");
        require(p.status == Status.Cumparat, "Produsul nu a fost cumparat inca!");
        require(bytes(_awb).length > 0, "AWB-ul nu poate fi gol!");
        require(bytes(_awb).length <= 50, "AWB invalid!");

        p.awb = _awb;
        p.status = Status.Trimis;
        p.deadline = block.timestamp + 30 days;

        emit ProdusTrimis(id, _awb);
    }

    // ==========================================
    // FUNCTII CUMPARATOR
    // ==========================================

    function cumpara(uint id)
        public payable candActiv rateLimit produsExista(id)
    {
        Produs storage p = produse[id];
        require(p.status == Status.Disponibil, "Produsul nu mai este disponibil!");
        require(msg.sender != p.vanzator, "Nu poti cumpara propriul produs!");
        require(msg.value == p.pret, "Suma trimisa nu corespunde pretului!");
        require(block.timestamp < p.expiraLa, "Listarea a expirat!");

        p.status = Status.Cumparat;
        p.cumparator = payable(msg.sender);
        p.deadline = block.timestamp + 30 days;

        emit ProdusCumparat(id, msg.sender, msg.value);
    }

    // ==========================================
    // FUNCTII OWNER
    // ==========================================

    function confirmaLivrare(uint id)
        public doarOwner noReentrancy produsExista(id)
    {
        Produs storage p = produse[id];
        require(p.status == Status.Trimis, "Produsul nu a fost trimis inca!");

        address vanzator = p.vanzator;
        uint suma = p.pret;

        p.status = Status.Livrat;
        p.pret = 0;

        balante[vanzator] += suma;
        emit ProdusLivrat(id, vanzator, suma);
    }

    function returneazaBani(uint id)
        public doarOwner noReentrancy produsExista(id)
    {
        Produs storage p = produse[id];
        require(
            p.status == Status.Cumparat || p.status == Status.Trimis,
            "Nu se pot returna banii in aceasta stare!"
        );

        address cumparator = p.cumparator;
        uint suma = p.pret;

        p.status = Status.Returnat;
        p.pret = 0;

        balante[cumparator] += suma;
        emit BaniReturnati(id, cumparator, suma);
    }

    function pauzeaza() public doarOwner {
        pauzat = true;
    }

    function activeaza() public doarOwner {
        pauzat = false;
    }

    // ==========================================
    // WITHDRAWAL PATTERN
    // ==========================================

    function retrageSold() public noReentrancy {
        uint suma = balante[msg.sender];
        require(suma > 0, "Nu ai sold de retras!");

        balante[msg.sender] = 0;
        payable(msg.sender).transfer(suma);

        emit SoldRetras(msg.sender, suma);
    }

    // ==========================================
    // TIMEOUT AUTOMAT
    // ==========================================

    function timeout(uint id) public noReentrancy produsExista(id) {
        Produs storage p = produse[id];
        require(p.status == Status.Trimis, "Produsul nu e in tranzit!");
        require(block.timestamp > p.deadline, "Termenul nu a expirat inca!");

        address cumparator = p.cumparator;
        uint suma = p.pret;

        p.status = Status.Returnat;
        p.pret = 0;

        balante[cumparator] += suma;
        emit BaniReturnati(id, cumparator, suma);
    }

    function anuleazaListareExpirata(uint id) public produsExista(id) {
        Produs storage p = produse[id];
        require(p.status == Status.Disponibil, "Produsul nu e disponibil!");
        require(block.timestamp > p.expiraLa, "Listarea nu a expirat inca!");

        p.status = Status.Expirat;
        numarListariPeAdresa[p.vanzator]--;
    }

    // ==========================================
    // FUNCTII DE CITIRE
    // ==========================================

    function getProdus(uint id)
        public view produsExista(id)
        returns (Produs memory)
    {
        return produse[id];
    }

    function getToateProduseleDisponibile()
        public view returns (Produs[] memory)
    {
        uint count = 0;
        for (uint i = 0; i < numarProduse; i++) {
            if (produse[i].status == Status.Disponibil) count++;
        }

        Produs[] memory rezultat = new Produs[](count);
        uint index = 0;
        for (uint i = 0; i < numarProduse; i++) {
            if (produse[i].status == Status.Disponibil) {
                rezultat[index] = produse[i];
                index++;
            }
        }
        return rezultat;
    }

    function getSoldContract() public view returns (uint) {
        return address(this).balance;
    }

    function getBalanta(address utilizator) public view returns (uint) {
        return balante[utilizator];
    }
}