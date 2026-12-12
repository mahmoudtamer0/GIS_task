import { useState } from "react";
import styles from "./FeatureModal.module.css";

export default function FeatureModal({ title,
    initialValues = { name: "", category: "" },
    saving,
    error,
    onSave,
    onClose,
    onRedraw
}) {

    const [name, setName] = useState(initialValues.name);
    const [category, setCategory] = useState(initialValues.category ?? "");

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({ name: name.trim(), category: category.trim() });
    };

    return (
        <div className={styles.overlay}>
            <form className={styles.modal} onSubmit={handleSubmit}>
                <h2 className={styles.title}>Save {title}</h2>

                <label className={styles.label}>
                    Name *
                    <input
                        className={styles.input}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        autoFocus
                        required
                    />
                </label>

                <label className={styles.label}>
                    Category
                    <input
                        className={styles.input}
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    />
                </label>

                {error && <p className={styles.error}>{error}</p>}

                {onRedraw && (
                    <button type="button" className={styles.btn} onClick={onRedraw} disabled={saving}>
                        Redraw shape
                    </button>
                )}
                <div className={styles.actions}>
                    <button type="button" className={styles.btn} onClick={onClose} disabled={saving}>
                        Back
                    </button>
                    <button type="submit" className={`${styles.btn} ${styles.btn_primary}`} disabled={saving}>
                        {saving ? "Saving..." : "Save"}
                    </button>
                </div>
            </form>
        </div>
    );
}