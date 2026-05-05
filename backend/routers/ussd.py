from fastapi import APIRouter, Request, Response
from services.kafka_service import producer
import logging
import uuid

router = APIRouter(prefix="/ussd", tags=["USSD Offline Interface"])
logger = logging.getLogger(__name__)

@router.post("/")
async def ussd_callback(request: Request):
    """
    Simulated callback endpoint for Telecom USSD gateways (e.g., Africa's Talking, Twilio).
    Provides access to the disaster reporting system for low-connectivity rural areas via 2G networks.
    """
    data = await request.form()
    session_id = data.get("sessionId", str(uuid.uuid4()))
    phone_number = data.get("phoneNumber", "Unknown")
    text = data.get("text", "")

    response_text = ""

    if text == "":
        response_text = "CON Welcome to DisasterIQ Emergency USSD\n"
        response_text += "1. Report Disaster\n"
        response_text += "2. Request Rescue\n"
        response_text += "3. Check Alerts"
    elif text == "1":
        response_text = "CON Select Disaster Type:\n"
        response_text += "1. Flood\n"
        response_text += "2. Fire\n"
        response_text += "3. Earthquake"
    elif text in ["1*1", "1*2", "1*3"]:
        disaster_map = {"1*1": "flood", "1*2": "fire", "1*3": "earthquake"}
        dtype = disaster_map.get(text)
        
        response_text = "END Emergency Reported. First responders warned."
        
        # Fire the event directly into the Kafka pipeline!
        await producer.disaster_created(session_id, {
            "type": dtype,
            "severity": "critical",
            "latitude": 0.0,
            "longitude": 0.0,
            "location_name": f"Rural User ({phone_number})",
            "description": "Reported offline via USSD interface."
        })
        logger.info(f"USSD Event Ingested: {dtype} from {phone_number}")

    else:
        response_text = "END Invalid Choice. Please try again."
        
    return Response(content=response_text, media_type="text/plain")
