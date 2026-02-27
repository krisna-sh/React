from flask import Flask, jsonify
from flask_cors import CORS 

app = Flask(__name__)


CORS(app, resources={r"/*": {"origins": "*"}})

@app.route("/test/json", methods=["GET"])
def testjson():
    user = {"name": "kris", "age": 21, "email": "kri456@example.com"}
    return jsonify(user)



if __name__ == "__main__":
    app.run(debug=True, host="127.0.0.1")