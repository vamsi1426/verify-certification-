// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract VerifyCert {
    struct Certificate {
        string id;
        string studentName;
        string course;
        string branch;
        string issuerName;
        string ipfsHash; // IPFS hash of the certificate PDF
        uint256 issueDate;
        bool isValid;
    }

    mapping(string => Certificate) public certificates;
    mapping(address => bool) public authorizedIssuers;
    address public owner;

    event CertificateIssued(string indexed id, string studentName, string ipfsHash, uint256 date);
    event CertificateRevoked(string indexed id);

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can perform this action");
        _;
    }

    modifier onlyIssuer() {
        require(authorizedIssuers[msg.sender] || msg.sender == owner, "Not authorized to issue certificates");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    function addIssuer(address _issuer) external onlyOwner {
        authorizedIssuers[_issuer] = true;
    }

    function removeIssuer(address _issuer) external onlyOwner {
        authorizedIssuers[_issuer] = false;
    }

    function issueCertificate(
        string memory _id,
        string memory _studentName,
        string memory _course,
        string memory _branch,
        string memory _issuerName,
        string memory _ipfsHash
    ) external onlyIssuer {
        require(bytes(certificates[_id].id).length == 0, "Certificate ID already exists");

        certificates[_id] = Certificate({
            id: _id,
            studentName: _studentName,
            course: _course,
            branch: _branch,
            issuerName: _issuerName,
            ipfsHash: _ipfsHash,
            issueDate: block.timestamp,
            isValid: true
        });

        emit CertificateIssued(_id, _studentName, _ipfsHash, block.timestamp);
    }

    function revokeCertificate(string memory _id) external onlyIssuer {
        require(bytes(certificates[_id].id).length != 0, "Certificate does not exist");
        require(certificates[_id].isValid, "Certificate is already revoked");

        certificates[_id].isValid = false;
        emit CertificateRevoked(_id);
    }

    function getCertificate(string memory _id) external view returns (Certificate memory) {
        require(bytes(certificates[_id].id).length != 0, "Certificate does not exist");
        return certificates[_id];
    }
}
