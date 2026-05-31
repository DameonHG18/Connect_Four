"use strict";

class GamePiece {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");

        this.colors = ["red", "yellow"];
        this.currentColorIndex = 0;

        this.redraw();

        this.canvas.addEventListener("dragstart", evt => {
            evt.dataTransfer.setData("text/plain", this.color);
            this.canvas.style.opacity = "0.4";
        });

        this.canvas.addEventListener("dragend", () => {
            this.canvas.style.opacity = "1";
        });
    }

    get color() {
        return this.colors[this.currentColorIndex];
    }

    switchColor() {
        this.currentColorIndex = this.currentColorIndex === 0 ? 1 : 0;
        this.redraw();
    }

    redraw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.ctx.beginPath();
        this.ctx.arc(40, 40, 30, 0, 2 * Math.PI);
        this.ctx.fillStyle = this.color;
        this.ctx.fill();

        this.ctx.strokeStyle = "black";
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
    }
}