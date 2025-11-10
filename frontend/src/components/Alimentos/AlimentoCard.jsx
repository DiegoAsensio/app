import {Link} from "react-router-dom";

export const AlimentoCard = ({alimento, onDelete, showActions = false}) => {
	const handleDelete = () => {
		if (window.confirm(`¿Estás seguro de eliminar ${alimento.nombre}?`)) {
			onDelete(alimento._id);
		}
	};

	return (
		<div className='bg-white rounded-lg shadow-md hover:shadow-lg transition p-6'>
			<h3 className='text-xl font-bold text-gray-800 mb-2'>
				{alimento.nombre}
			</h3>
			<p className='text-gray-600 text-sm mb-4'>{alimento.descripcion}</p>

			<div className='grid grid-cols-2 gap-3 mb-4'>
				<div className='bg-blue-50 p-3 rounded'>
					<p className='text-xs text-gray-600'>Calorías</p>
					<p className='text-lg font-bold text-blue-600'>
						{alimento.calorias} kcal
					</p>
				</div>
				<div className='bg-red-50 p-3 rounded'>
					<p className='text-xs text-gray-600'>Proteínas</p>
					<p className='text-lg font-bold text-red-600'>
						{alimento.proteinas}g
					</p>
				</div>
				<div className='bg-yellow-50 p-3 rounded'>
					<p className='text-xs text-gray-600'>Carbohidratos</p>
					<p className='text-lg font-bold text-yellow-600'>
						{alimento.carbohidratos}g
					</p>
				</div>
				<div className='bg-green-50 p-3 rounded'>
					<p className='text-xs text-gray-600'>Grasas</p>
					<p className='text-lg font-bold text-green-600'>{alimento.grasas}g</p>
				</div>
			</div>

			<div className='flex gap-2'>
				<Link
					to={`/alimentos/${alimento._id}`}
					className='flex-1 text-center bg-green-600 text-white py-2 rounded hover:bg-green-700 transition'
				>
					Ver Detalles
				</Link>

				{showActions && (
					<>
						<Link
							to={`/dashboard/alimentos/edit/${alimento._id}`}
							className='flex-1 text-center bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition'
						>
							Editar
						</Link>
						<button
							onClick={handleDelete}
							className='flex-1 bg-red-600 text-white py-2 rounded hover:bg-red-700 transition'
						>
							Eliminar
						</button>
					</>
				)}
			</div>
		</div>
	);
};
