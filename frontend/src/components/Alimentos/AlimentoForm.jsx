import {useState, useEffect} from "react";

export const AlimentoForm = ({
	initialData,
	onSubmit,
	onCancel,
	isEditing = false,
}) => {
	const [formData, setFormData] = useState({
		nombre: "",
		calorias: "",
		proteinas: "",
		carbohidratos: "",
		grasas: "",
		descripcion: "",
	});

	const [errors, setErrors] = useState({});

	useEffect(() => {
		if (initialData) {
			setFormData(initialData);
		}
	}, [initialData]);

	const validateForm = () => {
		const newErrors = {};

		if (!formData.nombre.trim()) {
			newErrors.nombre = "El nombre es obligatorio";
		}

		if (!formData.calorias || formData.calorias < 0) {
			newErrors.calorias = "Las calorías deben ser un número positivo";
		}

		if (!formData.proteinas || formData.proteinas < 0) {
			newErrors.proteinas = "Las proteínas deben ser un número positivo";
		}

		if (!formData.carbohidratos || formData.carbohidratos < 0) {
			newErrors.carbohidratos =
				"Los carbohidratos deben ser un número positivo";
		}

		if (!formData.grasas || formData.grasas < 0) {
			newErrors.grasas = "Las grasas deben ser un número positivo";
		}

		if (!formData.descripcion.trim()) {
			newErrors.descripcion = "La descripción es obligatoria";
		}

		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	const handleChange = (e) => {
		const {name, value} = e.target;
		setFormData((prev) => ({
			...prev,
			[name]:
				name === "nombre" || name === "descripcion"
					? value
					: parseFloat(value) || "",
		}));
		if (errors[name]) {
			setErrors((prev) => ({...prev, [name]: ""}));
		}
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		if (validateForm()) {
			onSubmit(formData);
		}
	};

	return (
		<form onSubmit={handleSubmit} className='space-y-4'>
			<div>
				<label className='block text-gray-700 font-medium mb-2'>
					Nombre del Alimento *
				</label>
				<input
					type='text'
					name='nombre'
					value={formData.nombre}
					onChange={handleChange}
					className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
						errors.nombre ? "border-red-500" : "border-gray-300"
					}`}
					placeholder='Ej: Pollo a la plancha'
				/>
				{errors.nombre && (
					<p className='text-red-500 text-sm mt-1'>{errors.nombre}</p>
				)}
			</div>

			<div className='grid grid-cols-2 gap-4'>
				<div>
					<label className='block text-gray-700 font-medium mb-2'>
						Calorías (kcal) *
					</label>
					<input
						type='number'
						name='calorias'
						value={formData.calorias}
						onChange={handleChange}
						className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
							errors.calorias ? "border-red-500" : "border-gray-300"
						}`}
						placeholder='165'
						step='0.1'
					/>
					{errors.calorias && (
						<p className='text-red-500 text-sm mt-1'>{errors.calorias}</p>
					)}
				</div>

				<div>
					<label className='block text-gray-700 font-medium mb-2'>
						Proteínas (g) *
					</label>
					<input
						type='number'
						name='proteinas'
						value={formData.proteinas}
						onChange={handleChange}
						className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
							errors.proteinas ? "border-red-500" : "border-gray-300"
						}`}
						placeholder='31'
						step='0.1'
					/>
					{errors.proteinas && (
						<p className='text-red-500 text-sm mt-1'>{errors.proteinas}</p>
					)}
				</div>

				<div>
					<label className='block text-gray-700 font-medium mb-2'>
						Carbohidratos (g) *
					</label>
					<input
						type='number'
						name='carbohidratos'
						value={formData.carbohidratos}
						onChange={handleChange}
						className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
							errors.carbohidratos ? "border-red-500" : "border-gray-300"
						}`}
						placeholder='0'
						step='0.1'
					/>
					{errors.carbohidratos && (
						<p className='text-red-500 text-sm mt-1'>{errors.carbohidratos}</p>
					)}
				</div>

				<div>
					<label className='block text-gray-700 font-medium mb-2'>
						Grasas (g) *
					</label>
					<input
						type='number'
						name='grasas'
						value={formData.grasas}
						onChange={handleChange}
						className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
							errors.grasas ? "border-red-500" : "border-gray-300"
						}`}
						placeholder='3.6'
						step='0.1'
					/>
					{errors.grasas && (
						<p className='text-red-500 text-sm mt-1'>{errors.grasas}</p>
					)}
				</div>
			</div>

			<div>
				<label className='block text-gray-700 font-medium mb-2'>
					Descripción *
				</label>
				<textarea
					name='descripcion'
					value={formData.descripcion}
					onChange={handleChange}
					rows='4'
					className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
						errors.descripcion ? "border-red-500" : "border-gray-300"
					}`}
					placeholder='Descripción del alimento...'
				/>
				{errors.descripcion && (
					<p className='text-red-500 text-sm mt-1'>{errors.descripcion}</p>
				)}
			</div>

			<div className='flex gap-4'>
				<button
					type='submit'
					className='flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition font-medium'
				>
					{isEditing ? "Actualizar Alimento" : "Crear Alimento"}
				</button>
				<button
					type='button'
					onClick={onCancel}
					className='flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-400 transition font-medium'
				>
					Cancelar
				</button>
			</div>
		</form>
	);
};
