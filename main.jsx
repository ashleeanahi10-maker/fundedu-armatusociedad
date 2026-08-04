:root {
  --teal-deep: #0396A6;
  --teal: #0AA6A6;
  --teal-green: #2EA684;
  --green: #5ABF69;
  --green-light: #83D95B;

  --ink: #0B2B2B;
  --paper: #FFFFFF;
  --mist: #EAF6F1;

  --font-title: 'Montserrat', system-ui, sans-serif;
  --font-body: 'Poppins', system-ui, sans-serif;
}

* { box-sizing: border-box; }

html, body, #root { height: 100%; }

body {
  margin: 0;
  font-family: var(--font-body);
  color: var(--ink);
  -webkit-font-smoothing: antialiased;
}

.stage {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 24px 16px;
}

.stage-bg {
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    radial-gradient(circle at 15% 10%, rgba(255,255,255,0.35), transparent 45%),
    linear-gradient(135deg, var(--teal-deep) 0%, var(--teal) 28%, var(--teal-green) 55%, var(--green) 78%, var(--green-light) 100%);
}

.wrap {
  width: 100%;
  max-width: 420px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--paper);
  padding: 0 4px;
}

.brand {
  font-family: var(--font-title);
  font-weight: 800;
  font-size: 1.05rem;
  letter-spacing: 0.02em;
}

.step-count {
  font-family: var(--font-body);
  font-weight: 500;
  font-size: 0.85rem;
  opacity: 0.9;
}

.dots {
  display: flex;
  gap: 8px;
  justify-content: center;
  padding: 2px 4px;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: rgba(255,255,255,0.45);
  transition: all 0.25s ease;
}

.dot-done {
  background: var(--dot-color);
}

.dot-active {
  width: 22px;
  background: var(--paper);
}

.card-slot {
  perspective: 1200px;
}

.card {
  background: var(--paper);
  border-radius: 22px;
  overflow: hidden;
  box-shadow: 0 24px 48px -20px rgba(3, 40, 40, 0.45);
  animation: card-in 0.4s ease both;
}

@keyframes card-in {
  from { opacity: 0; transform: translateY(14px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

.card-flap {
  position: relative;
  height: 96px;
  display: flex;
  align-items: flex-end;
  padding: 16px 20px;
}

.card-flap::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgba(255,255,255,0.18), transparent 60%);
}

.card-flap-icon {
  width: 52px;
  height: 52px;
  border-radius: 16px;
  background: var(--paper);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 18px -8px rgba(3, 40, 40, 0.5);
  transform: translateY(26px);
}

.card-body {
  padding: 42px 24px 30px;
  text-align: left;
}

.card-title {
  font-family: var(--font-title);
  font-weight: 700;
  font-size: 1.5rem;
  line-height: 1.25;
  margin: 0 0 12px;
  color: var(--ink);
}

.card-text {
  font-family: var(--font-body);
  font-weight: 400;
  font-size: 1rem;
  line-height: 1.55;
  color: rgba(11, 43, 43, 0.78);
  margin: 0;
}

.actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0 4px;
}

.btn-primary {
  flex: 1;
  border: none;
  border-radius: 999px;
  padding: 14px 20px;
  font-family: var(--font-title);
  font-weight: 700;
  font-size: 1rem;
  color: var(--paper);
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
  box-shadow: 0 12px 24px -10px rgba(3, 40, 40, 0.55);
}

.btn-primary:hover { transform: translateY(-2px); }
.btn-primary:active { transform: translateY(0); }

.btn-primary:focus-visible,
.btn-ghost:focus-visible {
  outline: 3px solid var(--paper);
  outline-offset: 3px;
}

.btn-ghost {
  border: none;
  background: transparent;
  color: var(--paper);
  font-family: var(--font-body);
  font-weight: 500;
  font-size: 0.95rem;
  padding: 14px 10px;
  cursor: pointer;
  opacity: 0.9;
}

.btn-ghost:disabled {
  opacity: 0;
  pointer-events: none;
}

@media (prefers-reduced-motion: reduce) {
  .card, .dot, .btn-primary { animation: none; transition: none; }
}
