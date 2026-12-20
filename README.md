# Piping Engineering Calculators (Android APK)

Mobile-only Capacitor 8 project built with HTML5, CSS3, Vanilla JavaScript, and GitHub Actions CI/CD.

## Features
- 15 built-in piping engineering calculators with SVG diagrams and step-by-step solutions
- Custom formula builder with textbook rendering and safe math evaluation
- JSON backup import and export
- Light and dark themes with safe-area layout support
- Offline-capable architecture (no external CDNs)

## Update Workflow
1. Edit files inside `www/`
2. Run in Termux:
   ```bash
   git add .
   git commit -m "Update calculator"
   git push origin main