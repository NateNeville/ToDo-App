import React, { useState } from 'react';
import Button from '../UI/Button';
import styles from './TodoForm.module.css';

const TodoForm = ({ addTodo }) => {
	// Состояние для новой задачи
	const [newTodo, setNewTodo] = useState('');

	// Фукнция для добавления новой задачи при отправке формы
	const submitFormHandler = (event) => {
		event.preventDefault();

		if (newTodo.trim() === '') {
			alert("Todo can't be empty");
		} else {
			addTodo(newTodo);
			setNewTodo('');
		}
	};

	return (
		<div className={styles.todoFormContainer}>
			<form onSubmit={submitFormHandler}>
				<input
					type="text"
					placeholder="Enter new todo"
					value={newTodo}
					onChange={(event) => setNewTodo(event.target.value)}
				/>

				<Button type="submit" title={`Submit`}>
					Add todo
				</Button>
			</form>
		</div>
	);
};

export default TodoForm;
