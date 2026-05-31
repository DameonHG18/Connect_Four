"use strict";

class Game {
    constructor(canvas, gamePiece) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");

        this.gamePiece = gamePiece;
        this.winner = null;
        this.gameOver = false;

        this.rows = 6;
        this.cols = 7;
        this.cellSize = 100;
        this.boardTop = 50;

        this.board = [
            ["", "", "", "", "", "", ""],
            ["", "", "", "", "", "", ""],
            ["", "", "", "", "", "", ""],
            ["", "", "", "", "", "", ""],
            ["", "", "", "", "", "", ""],
            ["", "", "", "", "", "", ""]
        ];

        this.drawBoard();
    }

    takeTurn(x) {
        if (this.gameOver) {
            return;
        }

        const col = Math.floor(x / this.cellSize);

        if (col < 0 || col >= this.cols) {
            return;
        }

        let rowToPlace = -1;

        for (let row = this.rows - 1; row >= 0; row--) {
            if (this.board[row][col] === "") {
                rowToPlace = row;
                break;
            }
        }

        if (rowToPlace === -1) {
            return;
        }

        this.board[rowToPlace][col] = this.gamePiece.color;
        this.drawPiece(rowToPlace, col, this.gamePiece.color);

        if (this.checkWinner()) {
            this.gameOver = true;
            return;
        }

        if (this.isDraw) {
            this.gameOver = true;
            return;
        }

        this.gamePiece.switchColor();
    }

    get isDraw() {
        if (this.winner !== null) {
            return false;
        }

        for (let col = 0; col < this.cols; col++) {
            if (this.board[0][col] === "") {
                return false;
            }
        }

        return true;
    }

    checkWinner() {
        const directions = [
            [0, 1],
            [1, 0],
            [1, 1],
            [1, -1]
        ];

        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                const color = this.board[row][col];

                if (color === "") {
                    continue;
                }

                for (const direction of directions) {
                    const rowDirection = direction[0];
                    const colDirection = direction[1];

                    let count = 1;

                    for (let i = 1; i < 4; i++) {
                        const nextRow = row + rowDirection * i;
                        const nextCol = col + colDirection * i;

                        if (
                            nextRow >= 0 &&
                            nextRow < this.rows &&
                            nextCol >= 0 &&
                            nextCol < this.cols &&
                            this.board[nextRow][nextCol] === color
                        ) {
                            count++;
                        } else {
                            break;
                        }
                    }

                    if (count === 4) {
                        this.winner = color;
                        this.gameOver = true;
                        return true;
                    }
                }
            }
        }

        return false;
    }

    drawBoard() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.ctx.fillStyle = "cornflowerblue";
        this.ctx.fillRect(0, this.boardTop, this.canvas.width, this.rows * this.cellSize);

        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                this.drawEmptySpace(row, col);
            }
        }
    }

    drawEmptySpace(row, col) {
        const centerX = col * this.cellSize + this.cellSize / 2;
        const centerY = this.boardTop + row * this.cellSize + this.cellSize / 2;

        this.ctx.beginPath();
        this.ctx.arc(centerX, centerY, 38, 0, 2 * Math.PI);
        this.ctx.fillStyle = "white";
        this.ctx.fill();

        this.ctx.strokeStyle = "black";
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
    }

    drawPiece(row, col, color) {
        const centerX = col * this.cellSize + this.cellSize / 2;
        const centerY = this.boardTop + row * this.cellSize + this.cellSize / 2;

        this.ctx.beginPath();
        this.ctx.arc(centerX, centerY, 35, 0, 2 * Math.PI);
        this.ctx.fillStyle = color;
        this.ctx.fill();

        this.ctx.strokeStyle = "black";
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
    }
}