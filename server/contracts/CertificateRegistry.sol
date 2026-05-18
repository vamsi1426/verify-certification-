// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract CertificateRegistry {
    struct Certificate {
        string ipfsHashPdf;
        string ipfsHashPhoto;
        uint256 timestamp;
        bool isRevoked;
        address issuer;
    }

    mapping(string => Certificate) public certificates;
    event CertificateIssued(string indexed certificateId, string ipfsHashPdf, uint256 timestamp);
    event CertificateRevoked(string indexed certificateId, uint256 timestamp);

    function issueCertificate(string memory _certificateId, string memory _ipfsHashPdf, string memory _ipfsHashPhoto) public {
        require(certificates[_certificateId].timestamp == 0, "Certificate already exists");
        
        certificates[_certificateId] = Certificate({
            ipfsHashPdf: _ipfsHashPdf,
            ipfsHashPhoto: _ipfsHashPhoto,
            timestamp: block.timestamp,
            isRevoked: false,
            issuer: msg.sender
        });

        emit CertificateIssued(_certificateId, _ipfsHashPdf, block.timestamp);
    }

    function revokeCertificate(string memory _certificateId) public {
        require(certificates[_certificateId].timestamp != 0, "Certificate does not exist");
        require(certificates[_certificateId].issuer == msg.sender, "Only issuer can revoke");
        require(!certificates[_certificateId].isRevoked, "Already revoked");

        certificates[_certificateId].isRevoked = true;
        emit CertificateRevoked(_certificateId, block.timestamp);
    }

    function verifyCertificate(string memory _certificateId) public view returns (bool, string memory, string memory, uint256, address) {
        Certificate memory cert = certificates[_certificateId];
        require(cert.timestamp != 0, "Certificate not found");
        return (!cert.isRevoked, cert.ipfsHashPdf, cert.ipfsHashPhoto, cert.timestamp, cert.issuer);
    }
}
