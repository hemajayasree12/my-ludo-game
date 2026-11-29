let players = ["Red", "Green", "Yellow", "Blue"];
let currentPlayer = 0;
let positions = [0, 0, 0, 0];

function rollDice() {
    let dice = Math.floor(Math.random() * 6) + 1;

    document.getElementById("dice").innerText =
        ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"][dice - 1];

    if (positions[currentPlayer] === 0 && dice !== 6) {
        document.getElementById("result").innerText =
            "Roll a 6 to start!";
    } else {
        positions[currentPlayer] += dice;

        if (positions[currentPlayer] >= 30) {
            positions[currentPlayer] = 30;

            document.getElementById("result").innerText =
                players[currentPlayer] + " Player Wins!";
            return;
        }

        document.getElementById("result").innerText =
            players[currentPlayer] + " moved to position " +
            positions[currentPlayer];
    }

    if (dice !== 6) {
        currentPlayer = (currentPlayer + 1) % 4;
    }

    document.getElementById("player").innerText =
        players[currentPlayer] + " Player's Turn";
}