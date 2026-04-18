from flask import Flask, request, jsonify
from flask_cors import CORS
from twilio.rest import Client

app = Flask(__name__)
CORS(app)

client = Client("ACxxxxx", "your_token")

@app.route("/call", methods=["POST"])
def call():
    to_number = request.json.get("phone")  # +91XXXXXXXXXX

    call = client.calls.create(
        twiml="""
        <Response>
          <Say>This is a cybersecurity training simulation. No real request is being made.</Say>
          <Pause length="1"/>
          <Say>Always verify urgent financial requests through official channels.</Say>
        </Response>
        """,
        to=to_number,
        from_="+1XXXXXXXXXX"  # your Twilio number
    )

    return jsonify({"sid": call.sid})

if __name__ == "__main__":
    app.run(debug=True)