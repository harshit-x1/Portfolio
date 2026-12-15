
import { useEffect, useRef } from "react";
import "./wrap.scss";

export default function Wrap() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");

        let width = 0;
        let height = 0;
        let animationId;

        let warp = false;
        let xDirection = 0;
        let yDirection = 0;

        const STAR_COUNT = 250;
        const keys = new Set();
        const stars = [];

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);

            width = window.innerWidth;
            height = window.innerHeight;

            canvas.width = width * dpr;
            canvas.height = height * dpr;

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        class Star {
            constructor() {
                this.reset();
            }

            reset() {
                this.x = (Math.random() - 0.5) * width;
                this.y = (Math.random() - 0.5) * height;
                this.z = Math.random() * width;
                this.pz = this.z;
            }

            update() {
                this.pz = this.z;

                const speed = warp ? 15 : 1.5;

                this.z -= speed;

                this.x += xDirection;
                this.y += yDirection;

                if (this.z < 1) {
                    this.reset();
                }
            }

            draw() {
                const cx = width / 2;
                const cy = height / 2;

                const sx = (this.x / this.z) * width + cx;
                const sy = (this.y / this.z) * height + cy;

                const px = (this.x / this.pz) * width + cx;
                const py = (this.y / this.pz) * height + cy;

                const size = Math.max(
                    0.5,
                    (1 - this.z / width) * 2.5
                );

                ctx.beginPath();
                ctx.moveTo(px, py);
                ctx.lineTo(sx, sy);

                ctx.strokeStyle = "#ffffff";
                ctx.lineWidth = warp ? size * 1.5 : size;
                ctx.stroke();

                if (!warp) {
                    ctx.beginPath();
                    ctx.arc(sx, sy, size / 2, 0, Math.PI * 2);
                    ctx.fillStyle = "#ffffff";
                    ctx.fill();
                }
            }
        }

        const createStars = () => {
            stars.length = 0;

            for (let i = 0; i < STAR_COUNT; i++) {
                stars.push(new Star());
            }
        };

        // Keyboard controls
        const onKeyDown = (e) => {
            const target = e.target;

            const isTyping =
                target instanceof HTMLElement &&
                (
                    target.isContentEditable ||
                    ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
                );

            // Don't interfere with typing
            if (isTyping) return;

            if (
                ["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)
            ) {
                e.preventDefault();
                keys.add(e.code);
            }

            if (e.code === "Space") {
                warp = true;
            }
        };

        const onKeyUp = (e) => {
            keys.delete(e.code);

            if (e.code === "Space") {
                warp = false;
            }
        };

        // Mouse controls
        const onPointerDown = (e) => {
            if (e.pointerType === "mouse" && e.button !== 0) return;

            warp = true;
            canvas.setPointerCapture(e.pointerId);
        };

        const onPointerUp = () => {
            warp = false;
        };

        // Animation loop
        const draw = () => {
            xDirection = 0;
            yDirection = 0;

            if (keys.has("ArrowLeft")) xDirection = 2;
            if (keys.has("ArrowRight")) xDirection = -2;
            if (keys.has("ArrowUp")) yDirection = 2;
            if (keys.has("ArrowDown")) yDirection = -2;

            ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
            ctx.fillRect(0, 0, width, height);

            stars.forEach((star) => {
                star.update();
                star.draw();
            });

            animationId = requestAnimationFrame(draw);
        };

        resize();
        createStars();

        ctx.fillStyle = "#000000";
        ctx.fillRect(0, 0, width, height);

        animationId = requestAnimationFrame(draw);

        // Event listeners
        window.addEventListener("resize", resize);
        window.addEventListener("keydown", onKeyDown);
        window.addEventListener("keyup", onKeyUp);

        canvas.addEventListener("pointerdown", onPointerDown);
        window.addEventListener("pointerup", onPointerUp);
        window.addEventListener("pointercancel", onPointerUp);

        return () => {
            cancelAnimationFrame(animationId);

            window.removeEventListener("resize", resize);
            window.removeEventListener("keydown", onKeyDown);
            window.removeEventListener("keyup", onKeyUp);

            canvas.removeEventListener("pointerdown", onPointerDown);
            window.removeEventListener("pointerup", onPointerUp);
            window.removeEventListener("pointercancel", onPointerUp);
        };
    }, []);

    return (
        <div className="warp-wrap">
            <canvas ref={canvasRef} className="warp-canvas" />
        </div>
    );
}
