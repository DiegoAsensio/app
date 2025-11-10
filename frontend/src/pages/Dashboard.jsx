import {useState, useEffect} from "react";
import {Link, useNavigate} from "react-router-dom";
import {useAuth} from "../context/AuthContext";
import {alimentoService} from "../services/alimentoService";
import {AlimentoCard} from "../components/Alimentos/AlimentoCard";
import {AlimentoForm} from "../components/Alimentos/AlimentoForm";

export const Dashboard = () => {
	const {user} = useAuth();
	const navigate = useNavigate();
	const [alimentos, setAlimentos] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const [showForm, setShowForm] = useState(false);
	const [editingAlimento, setEditingAlimento] = useState(null);

	useEffect(() => {
		loadAlimentos();
	}, []);

	const loadAlimentos = async () => {
		try {
			setLoading(true);
			const response = await alimentoService.getAll();
			setAlimentos(response.data || response);
			setError("");
		} catch (err) {
			setError("Error al cargar alimentos");
		} finally {
			setLoading(false);
		}
	};

	const handleCreateAlimento = async (formData) => {
		try {
			await alimentoService.create(formData);
			setShowForm(false);
			loadAlimentos();
			alert("Alimento creado exitosamente");
		} catch (err) {
			alert(err.message || "Error al crear alimento");
		}
	};

	const handleUpdateAlimento = async (formData) => {
		try {
			await alimentoService.update(editingAlimento._id, formData);
			setEditingAlimento(null);
			loadAlimentos();
			alert("Alimento actualizado exitosamente");
		} catch (err) {
			alert(err.message || "Error al actualizar alimento");
		}
	};

	const handleDeleteAlimento = async (id) => {
		try {
			await alimentoService.delete(id);
			loadAlimentos();
			alert("Alimento eliminado exitosamente");
		} catch (err) {
			alert(err.message || "Error al eliminar alimento");
		}
	};

	const handleEdit = (alimento) => {
		setEditingAlimento(alimento);
		setShowForm(false);
	};

	const handleCancelForm = () => {
		setShowForm(false);
		setEditingAlimento(null);
	};

	return (
		<div className='container mx-auto px-4 py-8'>
			{/* Header */}
			<div className='bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg p-8 mb-8'>
				<h1 className='text-3xl font-bold mb-2'>
					¡Bienvenido, {user?.name}! 👋
				</h1>
				<p className='text-green-100'>
					Gestiona tus alimentos desde tu panel de control
				</p>
			</div>

			{/* Actions */}
			<div className='mb-8'>
				<button
					onClick={() => {
						setShowForm(!showForm);
						setEditingAlimento(null);
					}}
					className='bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition font-medium'
				>
					{showForm ? "✕ Cancelar" : "+ Crear Nuevo Alimento"}
				</button>
			</div>

			{/* Form */}
			{(showForm || editingAlimento) && (
				<div className='bg-white rounded-lg shadow-lg p-6 mb-8'>
					<h2 className='text-2xl font-bold text-gray-800 mb-6'>
						{editingAlimento ? "Editar Alimento" : "Crear Nuevo Alimento"}
					</h2>
					<AlimentoForm
						initialData={editingAlimento}
						onSubmit={
							editingAlimento ? handleUpdateAlimento : handleCreateAlimento
						}
						onCancel={handleCancelForm}
						isEditing={!!editingAlimento}
					/>
				</div>
			)}

			{/* Error */}
			{error && (
				<div className='bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4'>
					{error}
				</div>
			)}

			{/* Lista de alimentos */}
			<div className='bg-white rounded-lg shadow-lg p-6'>
				<h2 className='text-2xl font-bold text-gray-800 mb-6'>
					Mis Alimentos ({alimentos.length})
				</h2>

				{loading ? (
					<div className='flex justify-center py-12'>
						<div className='animate-spin rounded-full h-12 w-12 border-b-2 border-green-600'></div>
					</div>
				) : alimentos.length === 0 ? (
					<div className='text-center py-12'>
						<p className='text-gray-500 text-lg mb-4'>
							No hay alimentos creados
						</p>
						<button
							onClick={() => setShowForm(true)}
							className='text-green-600 hover:text-green-700 font-medium'
						>
							Crear tu primer alimento
						</button>
					</div>
				) : (
					<div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
						{alimentos.map((alimento) => (
							<div key={alimento._id}>
								<AlimentoCard
									alimento={alimento}
									onDelete={handleDeleteAlimento}
									showActions={true}
								/>
								<button
									onClick={() => handleEdit(alimento)}
									className='w-full mt-2 bg-yellow-500 text-white py-2 rounded hover:bg-yellow-600 transition'
								>
									✏️ Editar
								</button>
							</div>
						))}
					</div>
				)}
			</div>
		</div>
	);
};
