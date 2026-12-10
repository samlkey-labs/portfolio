<script>
const TRANSITION_MS = 720;
const PAGE_KEYS = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 };

// Keys, wheel and swipes inside form fields belong to the field, not the pager
const inField = (e) => e.target.closest?.('input, textarea, select');

export default {
    name: 'ScrollBar',
    // input handling only, nothing to draw
    render: () => null,
    data() {
        return {
            pageIndex: 0,
            pageCount: 0,
            isAnimating: false,
            touchStartY: 0,
        }
    },
    mounted() {
        this.pageCount = document.querySelectorAll('div[name="scroll"]').length;
        this.updateOverscroll();

        this._listeners = {
            wheel: (e) => {
                if (inField(e)) return;
                e.preventDefault();
                this.Scroll(e.deltaY);
            },
            keydown: (e) => {
                if (!(e.key in PAGE_KEYS) || inField(e)) return;
                e.preventDefault();
                this.Scroll(PAGE_KEYS[e.key]);
            },
            touchstart: (e) => { this.touchStartY = e.touches[0].clientY; },
            touchend: (e) => {
                if (inField(e)) return;
                const delta = this.touchStartY - e.changedTouches[0].clientY;
                if (Math.abs(delta) > 40) this.Scroll(delta);
            },
        };
        for (const [type, fn] of Object.entries(this._listeners)) {
            window.addEventListener(type, fn, { passive: type !== 'wheel' && type !== 'keydown' });
        }
    },
    beforeUnmount() {
        for (const [type, fn] of Object.entries(this._listeners)) {
            window.removeEventListener(type, fn);
        }
    },
    methods: {
        updateOverscroll() {
            document.documentElement.style.overscrollBehaviorY =
                this.pageIndex === 0 ? 'auto' : 'none';
        },
        Scroll(deltaY) {
            const next = this.pageIndex + Math.sign(deltaY);
            this.goToPage(Math.min(Math.max(next, 0), this.pageCount - 1));
        },
        goToPage(index) {
            if (this.isAnimating || index === this.pageIndex || index < 0) return;
            this.pageIndex = index;
            this.$emit('navigate', index);
            this.updateOverscroll();
            this.isAnimating = true;
            setTimeout(() => { this.isAnimating = false; }, TRANSITION_MS + 50);
        }
    }
}
</script>
