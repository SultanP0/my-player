# importing

from flask import Flask, jsonify, request

from flask_cors import CORS

import sqlite3

app = Flask(__name__)
CORS(app)






def get_db():
    conn = sqlite3.connect("players.db")
    return conn


def init_db():
    conn = get_db()

    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS players (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            rating INTEGER NOT NULL
        )
        """
    )

    conn.commit()
    conn.close()






@app.route("/")
def home():
    return jsonify({"message": "Player API is running"})






@app.route("/players", methods=["POST"])
def add_players():
    data = request.get_json()
    conn = get_db()
    cursor = conn.execute(
        "INSERT INTO players (name, rating) VALUES (?, ?)",
        (data["name"], data["rating"]),
    )
    conn.commit()
    new_id = cursor.lastrowid
    conn.close()
    return jsonify({"id" : new_id, "name":data["name"], "rating" : data["rating"]},), 201



@app.route("/players")
def get_players():
    conn = get_db()
    rows = conn.execute("SELECT id, name, rating FROM players").fetchall()
    conn.close()
    players = []
    for row in rows:
        players.append({"id": row[0], "name": row[1], "rating" :row[2]},)
    return jsonify(players)
    

# deletes one player, using the id from the address
@app.route("/players/<int:player_id>", methods=["DELETE"])
def delete_player(player_id):
    conn = get_db()
    conn.execute("DELETE FROM players WHERE id = ?", (player_id,))
    conn.commit()
    conn.close()
    return jsonify({"message": "Player deleted"})







@app.route("/players/<int:player_id>", methods=["PUT"])
def update_player(player_id):
    data = request.get_json()
    conn = get_db()
    conn.execute("UPDATE players SET rating = ? WHERE id = ?", (data["rating"],  player_id,))
    conn.commit()
    conn.close()
    return jsonify({"id": player_id, "rating": data["rating"]})


if __name__ == "__main__":
    init_db()
    app.run(debug=True)

