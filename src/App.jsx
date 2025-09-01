import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import TodoForm from './components/Todos/TodoForm';
import TodoList from './components/Todos/TodoList';
import TodosActions from './components/Todos/TodosActions';
import './App.css';

const App = () => {
	// Состояние для списка всех задач
	const [todos, setTodos] = useState([]);
	// Все выполненные задачи
	const completedTodos = todos.filter((todo) => todo.isCompleted);

	// Получения данных о списке задач (при наличии) из локального хранилища
	useEffect(() => {
		const cachedTodos = JSON.parse(localStorage.getItem('todos'));
		setTodos(cachedTodos || []);
	}, []);

	// Обновление данных в локальном хранилище при изменении списка задач
	useEffect(() => {
		localStorage.setItem('todos', JSON.stringify(todos));
	}, [todos]);

	// Функция для добавления новой задачи
	const addTodoHandler = (text) => {
		const newTodo = {
			id: uuidv4(),
			text: text,
			isCompleted: false,
		};

		setTodos([...todos, newTodo]);
	};

	// Функция для удаления конкретной задачи
	const deleteTodoHandler = (id) => {
		setTodos(todos.filter((todo) => todo.id !== id));
	};

	// Функция для переключения состояния "выполнено/не выполнено" у конкретной задачи
	const toggleTodoHandler = (id) => {
		setTodos(
			todos.map((todo) =>
				todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : { ...todo }
			)
		);
	};

	// Функция для удаления всех задач из списка
	const resetTodosHandler = () => {
		setTodos([]);
	};

	// Функция для удаления всех выполненных задач
	const deleteCompletedTodosHandler = () => {
		setTodos(todos.filter((todo) => !todo.isCompleted));
	};

	return (
		<div className="App">
			<h1>Todo App</h1>

			<TodoForm addTodo={addTodoHandler} />

			{todos.length > 0 && (
				<TodosActions
					resetTodos={resetTodosHandler}
					deleteCompletedTodos={deleteCompletedTodosHandler}
					completedTodos={completedTodos}
				/>
			)}

			<TodoList todos={todos} deleteTodo={deleteTodoHandler} toggleTodo={toggleTodoHandler} />

			{completedTodos.length > 0 && (
				<h2>{`You have successfully completed ${completedTodos.length} ${
					completedTodos.length > 1 ? 'todos' : 'todo'
				}`}</h2>
			)}
		</div>
	);
};

export default App;
