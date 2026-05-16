/**
 * WordPress DOM-Inertia Protocol - Core Engine
 * Optimizes INP & CLS by dynamically managing off-screen DOM trees.
 */
class DOMInertiaObserver {
    constructor(options = {}) {
        this.options = Object.assign({
            targetSelectors: 'main > section, footer, .elementor-section',
            rootMargin: '400px 0px 400px 0px',
            debug: false
        }, options);

        this.observer = null;
        if ('IntersectionObserver' in window && 'inert' in HTMLElement.prototype) {
            this.init();
        } else if (this.options.debug) {
            console.warn('DOM-Inertia Protocol: Browser capabilities missing (Inert/IntersectionObserver).');
        }
    }

    init() {
        const config = {
            root: null,
            rootMargin: this.options.rootMargin,
            threshold: 0
        };

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.wakeUp(entry.target);
                } else {
                    this.sleep(entry.target);
                }
            });
        }, config);

        this.observeElements();
    }

    observeElements() {
        const elements = document.querySelectorAll(this.options.targetSelectors);
        elements.forEach(el => this.observer.observe(el));
    }

    sleep(element) {
        if (!element.hasAttribute('inert')) {
            element.setAttribute('inert', '');
            element.setAttribute('aria-hidden', 'true');
            if (this.options.debug) element.style.border = '2px dashed #ff4757';
        }
    }

    wakeUp(element) {
        if (element.hasAttribute('inert')) {
            element.removeAttribute('inert');
            element.removeAttribute('aria-hidden');
            if (this.options.debug) element.style.border = '2px dashed #2ed573';
        }
    }
}

// Global initialization
document.addEventListener('DOMContentLoaded', () => {
    window.WP_DOM_Inertia = new DOMInertiaObserver({
        debug: false
    });
});