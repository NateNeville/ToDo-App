import React from 'react';
import { RiDeleteBin2Line, RiRefreshLine } from 'react-icons/ri';
import Button from '../UI/Button';
import styles from './TodosActions.module.css';

const TodosActions = ({ resetTodos, deleteCompletedTodos, completedTodos }) => {
	return (
		<div className={styles.todosActionsContainer}>
			<Button title={`Reset todos`} onClick={resetTodos}>
				<RiRefreshLine />
			</Button>

			<Button
				title={`Clear completed todos`}
				onClick={deleteCompletedTodos}
				disabled={!completedTodos.length}>
				<RiDeleteBin2Line />
			</Button>
		</div>
	);
};

export default TodosActions;
