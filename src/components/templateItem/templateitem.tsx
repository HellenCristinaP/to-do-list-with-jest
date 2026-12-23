'use client';
import { useEffect, useState } from "react";
import type { Data } from "@/utils/types";
import { deleteTaskServ, updateTaskServ } from "@/utils/services"
import { useTaskStore } from "@/utils/zustand";
import styles from "./templateitem.module.css";

export default function TemplateItem({ Data }: { Data: Data; }) {
    const [itemStatus, setItemStatus] = useState("pending");
    const [isEditing, setIsEditing] = useState(false);
    const [displayedText, setDisplayedText] = useState(Data.text);
    const [displayedDescription, setDisplayedDescription] = useState(Data.description ?? "");
    const [editedText, setEditedText] = useState(Data.text);
    const [editedDescription, setEditedDescription] = useState(Data.description ?? "");
    const [editError, setEditError] = useState("");
    const index = Data._id
    const deleteTask = useTaskStore((state) => state.deleteTask)
    const updateTask = useTaskStore((state) => state.updateTask)

    useEffect(() => {
        setDisplayedText(Data.text);
        setDisplayedDescription(Data.description ?? "");
    }, [Data.text, Data.description]);

    function handleCheckBoxChange() {
        const checkbox = document.querySelector('input[type="checkbox"]') as HTMLInputElement;

        if (checkbox.checked) {
            setItemStatus("completed");
        } else {
            setItemStatus("pending");
        }
    }

    function handleDeleteItem() {
        deleteTaskServ(index)
        deleteTask(index)
    }

    function handleStartEdit() {
        setEditedText(displayedText);
        setEditedDescription(displayedDescription);
        setEditError("");
        setIsEditing(true);
    }

    function handleCancelEdit() {
        setEditedText(displayedText);
        setEditedDescription(displayedDescription);
        setEditError("");
        setIsEditing(false);
    }

    async function handleEdit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const text = editedText.trim();
        const description = editedDescription.trim();
        if (!text) {
            setEditError("O título da tarefa é obrigatório.");
            return;
        }

        try {
            await updateTaskServ(index, {
                text,
                description,
                status: Data.status,
            });
            updateTask(index, { text, description });
            setDisplayedText(text);
            setDisplayedDescription(description);
            setIsEditing(false);
            setEditError("");
        } catch (error) {
            console.error("Erro ao atualizar tarefa:", error);
            setEditError("Não foi possível salvar a tarefa. Tente novamente.");
        }
    }

    return (
        <div data-testid="template-item">
            <li className={styles.li} data-testid="item">
                <input
                    type="checkbox"
                    value={itemStatus}
                    onChange={handleCheckBoxChange}
                    className={styles.checkbox}
                />
                <div className={styles.content}>
                    {isEditing ? (
                        <form className={styles.editForm} onSubmit={handleEdit}>
                            <input
                                aria-label="Título da tarefa"
                                className={styles.editInput}
                                onChange={(event) => setEditedText(event.target.value)}
                                value={editedText}
                                required
                            />
                            <textarea
                                aria-label="Descrição da tarefa"
                                className={styles.editInput}
                                onChange={(event) => setEditedDescription(event.target.value)}
                                value={editedDescription}
                                rows={2}
                            />
                            {editError && (
                                <span className={styles.editError} role="alert">
                                    {editError}
                                </span>
                            )}
                            <div className={styles.editActions}>
                                <button className={styles.saveButton} type="submit">
                                    Salvar
                                </button>
                                <button
                                    className={styles.cancelButton}
                                    onClick={handleCancelEdit}
                                    type="button"
                                >
                                    Cancelar
                                </button>
                            </div>
                        </form>
                    ) : (
                        <>
                            <p>{displayedText}</p>
                            {displayedDescription && (
                                <p className={styles.description}>{displayedDescription}</p>
                            )}
                        </>
                    )}
                </div>
                <div className={styles.buttons}>
                    {!isEditing && (
                        <button className={styles.button} onClick={handleStartEdit}>
                            Editar
                        </button>
                    )}
                    <button className={`${styles.button} ${styles.excluir}`} id="excluir" onClick={handleDeleteItem}>
                        Excluir
                    </button>
                </div>
            </li>
        </div>
    );
}
