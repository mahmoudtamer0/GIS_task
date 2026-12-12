import styles from "./Sidebar.module.css";

export default function Sidebar({
    features = [],
    loading,
    error,
    type,
    onTypeChange,
    search,
    onSearchChange,
    selectedId,
    onSelect,
    onEdit,
    onDelete
}) {
    return (
        <aside className={styles.sidebar}>
            <header className={styles.sidebar_header}>GIS Features</header>

            <div className={styles.filters}>
                <input
                    className={styles.input}
                    type="text"
                    placeholder="Search by name..."
                    value={search}
                    onChange={(e) => onSearchChange(e.target.value)}
                />
                <select
                    className={styles.input}
                    value={type}
                    onChange={(e) => onTypeChange(e.target.value)}
                >
                    <option value="">All types</option>
                    <option value="Point">Point</option>
                    <option value="LineString">LineString</option>
                    <option value="Polygon">Polygon</option>
                </select>
            </div>

            <div className={styles.sidebar_body}>
                <p className={styles.count}>
                    {loading ? "Loading..." : `${features.length} features in view`}
                </p>

                {error && <p className={styles.error}>{error}</p>}

                <ul className={styles.list}>
                    {features.map((f) => (
                        <li
                            key={f.id}
                            className={`${styles.item} ${f.id === selectedId ? styles.item_active : ""}`}
                        >
                            <button className={styles.item_main} onClick={() => onSelect(f)}>
                                <span className={styles.item_name}>{f.properties.name}</span>
                                <span className={styles.item_meta}>
                                    {f.geometry.type}
                                    {f.properties.category ? ` · ${f.properties.category}` : ""}
                                </span>
                            </button>

                            <button className={styles.action} onClick={() => onEdit(f)}>
                                Edit
                            </button>

                            <button className={`${styles.action} ${styles.action_danger}`} onClick={() => onDelete(f)}>
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </aside>
    );
}