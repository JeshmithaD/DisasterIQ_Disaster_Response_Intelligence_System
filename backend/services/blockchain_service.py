import hashlib
import json
import time
import logging

logger = logging.getLogger(__name__)

class TransparentReliefBlockchain:
    """
    A cryptographic Proof-of-Work blockchain architecture used to maintain an 
    immutable, transparent public ledger of all disaster relief resource allocations.
    This prevents corruption and ensures supply-chain traceability.
    """
    def __init__(self):
        self.chain = []
        self.pending_transactions = []
        # Create the genesis block
        self.new_block(previous_hash="1", proof=100)
        logger.info("Blockchain Ledger Genesis Block Initialized")

    def new_block(self, proof: int, previous_hash: str = None) -> dict:
        block = {
            'index': len(self.chain) + 1,
            'timestamp': time.time(),
            'transactions': self.pending_transactions,
            'proof': proof,
            'previous_hash': previous_hash or self.hash(self.chain[-1]),
        }
        self.pending_transactions = []
        self.chain.append(block)
        return block

    def record_resource_allocation(self, sender: str, recipient: str, resource_type: str, quantity: int, disaster_id: str) -> dict:
        """
        Records a transaction showing the movement of disaster resources.
        Mines a new block immediately to secure the record.
        """
        transaction = {
            'amount': quantity,
            'resource_type': resource_type,
            'sender': sender,
            'recipient_disaster_zone': disaster_id,
            'timestamp': time.time()
        }
        self.pending_transactions.append(transaction)
        
        # Mine block
        last_block = self.chain[-1]
        proof = self.proof_of_work(last_block['proof'])
        mined_block = self.new_block(proof)
        
        logger.info(f"🔗 [BLOCKCHAIN] Immobilized Record: {quantity} unit(s) of '{resource_type}' deployed to {disaster_id}. Block Hash: {self.hash(mined_block)[:16]}...")
        return mined_block

    def get_full_chain(self):
        return {
            "chain": self.chain,
            "length": len(self.chain)
        }

    @staticmethod
    def hash(block: dict) -> str:
        block_string = json.dumps(block, sort_keys=True).encode()
        return hashlib.sha256(block_string).hexdigest()

    def proof_of_work(self, last_proof: int) -> int:
        proof = 0
        while not self.valid_proof(last_proof, proof):
            proof += 1
        return proof

    @staticmethod
    def valid_proof(last_proof: int, proof: int) -> bool:
        guess = f'{last_proof}{proof}'.encode()
        guess_hash = hashlib.sha256(guess).hexdigest()
        return guess_hash[:4] == "0000"

# Global blockchain ledger
relief_chain = TransparentReliefBlockchain()
