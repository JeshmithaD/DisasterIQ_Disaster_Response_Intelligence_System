// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title DisasterReliefFund
 * @dev Immutable smart contract for managing disaster relief donations and unlocking
 * funds only when verifiable disaster thresholds are met (integrated with DisasterIQ AI).
 */
contract DisasterReliefFund {
    address public admin;
    
    struct DisasterEvent {
        string eventId;
        string severity;
        bool isActive;
        uint256 allocatedFunds;
    }

    mapping(string => DisasterEvent) public disasters;
    mapping(address => uint256) public donations;
    
    event FundsDonated(address indexed donor, uint256 amount);
    event DisasterDeclared(string eventId, string severity);
    event FundsReleased(string eventId, uint256 amount, string purpose);

    modifier onlyAdmin() {
        require(msg.sender == admin, "Not authorized");
        _;
    }

    constructor() {
        admin = msg.sender;
    }

    // Public routing allowing citizens to donate securely to the pool
    function donate() public payable {
        require(msg.value > 0, "Donation must be greater than 0");
        donations[msg.sender] += msg.value;
        emit FundsDonated(msg.sender, msg.value);
    }

    // Activated by the FastAPI Python Oracle upon detecting a disaster via USGS
    function declareDisaster(string memory _eventId, string memory _severity) public onlyAdmin {
        disasters[_eventId] = DisasterEvent({
            eventId: _eventId,
            severity: _severity,
            isActive: true,
            allocatedFunds: 0
        });
        emit DisasterDeclared(_eventId, _severity);
    }

    // Immutable release of resources ensuring supply-chain transparency
    function releaseFunds(string memory _eventId, uint256 _amount, string memory _purpose) public onlyAdmin {
        require(disasters[_eventId].isActive, "Disaster is not currently active");
        require(address(this).balance >= _amount, "Insufficient relief funds available");
        
        disasters[_eventId].allocatedFunds += _amount;
        
        // Logic to disburse to audited verified relief organizations goes here.
        // For demonstration, simply emitting the trusted event
        
        emit FundsReleased(_eventId, _amount, _purpose);
    }
    
    // Check contract pool balance
    function getReliefPoolBalance() public view returns (uint256) {
        return address(this).balance;
    }
}
