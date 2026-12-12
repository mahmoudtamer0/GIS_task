import styles from "./Toolbar.module.css";

const TOOLS = [
    { mode: "Point", label: "Point", tip: "Draw a single point" },
    { mode: "LineString", label: "Line", tip: "Draw a line through several points" },
    { mode: "Polygon", label: "Polygon", tip: "Draw a closed area" },
];

const getHint = (mode, pointsCount) => {
    if (!mode) return "Pick a tool to start drawing on the map";
    if (mode === "Point") return "Click on the map to place the point";
    return `Click to add points (${pointsCount}), then press Finish`;
};

export default function Toolbar({ mode, pointsCount, canFinish, onStart, onUndo, onCancel, onFinish }) {
    return (
        <div className={styles.wrap}>
            <div className={styles.toolbar}>
                <span className={styles.label}>Draw</span>

                {TOOLS.map((t) => (
                    <button
                        key={t.mode}
                        title={t.tip}
                        className={`${styles.btn} ${mode === t.mode ? styles.btn_active : ""}`}
                        onClick={() => onStart(t.mode)}
                    >
                        {t.label}
                    </button>
                ))}

                <span className={styles.divider} />

                <button className={styles.btn} title="Remove the last point" onClick={onUndo} disabled={pointsCount === 0}>Undo</button>
                <button className={styles.btn} title="Discard the current drawing" onClick={onCancel} disabled={!mode}>Cancel</button>
                <button
                    className={`${styles.btn} ${styles.btn_primary}`}
                    title="Finish the shape and save it"
                    onClick={onFinish}
                    disabled={!canFinish || mode === "Point"}
                >
                    Finish
                </button>
            </div>

            <div className={styles.hint}>{getHint(mode, pointsCount)}</div>
        </div>
    );
}