/**
 * Loading spinner with optional text.
 */
export default function Loader() {
    return (
        <div className="loader" role="status" aria-label="Loading">
            <div className="loader__spinner" />
            <span className="loader__text">Fetching fresh news…</span>
        </div>
    );
}
