/**
 * Error banner with retry button.
 */
export default function ErrorMessage({ message, onRetry }) {
    return (
        <div className="error-message" role="alert">
            <div className="error-message__icon">⚠️</div>
            <p className="error-message__text">{message}</p>
            {onRetry && (
                <button
                    id="retry-btn"
                    className="error-message__retry"
                    onClick={onRetry}
                >
                    Try Again
                </button>
            )}
        </div>
    );
}
