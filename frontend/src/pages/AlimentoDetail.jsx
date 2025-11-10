import {useState, useEffect} from "react";
import {useParams, useNavigate, Link} from "react-router-dom";
import {alimentoService} from "../services/alimentoService";

export const AlimentoDetail = () => {
	const {id} = useParams();
	const navigate = useNavigate();
	const [alimento, setAlimento] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	useEffect(() => {
		loadAlimento();
	}, [id]);

	const loadAlimento = async () => {
		try {
			setLoading(true);
			const data = await alimentoService.getById(id);
			setAlimento(data);
			setError("");
		} catch (err) {
			setError("Error al cargar el alimento");
			console.error(err);
		} finally {
			setLoading(false);
		}
	};

	if (loading) {
		return (
			<div className='flex justify-center items-center min-h-screen'>
				<div className='animate-spin rounded-full h-12 w-12 border-b-2 border-green-600'></div>
			</div>
		);
	}

	if (error || !alimento) {
		return (
			<div className='container mx-auto px-4 py-8'>
				<div className='bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded'>
					{error || "Alimento no encontrado"}
				</div>
				<Link
					to='/alimentos'
					className='text-green-600 hover:underline mt-4 inline-block'
				>
					← Volver al catálogo
				</Link>
			</div>
		);
	}

	return (
		<div className='container mx-auto px-4 py-8 max-w-4xl'>
			<Link
				to='/alimentos'
				className='text-green-600 hover:underline mb-4 inline-block'
			>
				← Volver al catálogo
			</Link>

			<div className='bg-white rounded-lg shadow-lg p-8'>
				<h1 className='text-4xl font-bold text-gray-800 mb-4'>
					{alimento.nombre}
				</h1>

				<p className='text-gray-600 text-lg mb-8'>{alimento.descripcion}</p>

				<div className='grid md:grid-cols-2 gap-6 mb-8'>
					<div className='bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg'>
						<div className='flex justify-between items-center'>
							<div>
								<p className='text-blue-600 text-sm font-medium'>CALORÍAS</p>
								<p className='text-4xl font-bold text-blue-700'>
									{alimento.calorias}
								</p>
							</div>
							<div className='text-5xl'>🔥</div>
						</div>
						<p className='text-blue-600 text-sm mt-2'>kcal por 100g</p>
					</div>

					<div className='bg-gradient-to-br from-red-50 to-red-100 p-6 rounded-lg'>
						<div className='flex justify-between items-center'>
							<div>
								<p className='text-red-600 text-sm font-medium'>PROTEÍNAS</p>
								<p className='text-4xl font-bold text-red-700'>
									{alimento.proteinas}g
								</p>
							</div>
							<div className='text-5xl'>💪</div>
						</div>
						<p className='text-red-600 text-sm mt-2'>gramos por 100g</p>
					</div>

					<div className='bg-gradient-to-br from-yellow-50 to-yellow-100 p-6 rounded-lg'>
						<div className='flex justify-between items-center'>
							<div>
								<p className='text-yellow-600 text-sm font-medium'>
									CARBOHIDRATOS
								</p>
								<p className='text-4xl font-bold text-yellow-700'>
									{alimento.carbohidratos}g
								</p>
							</div>
							<div className='text-5xl'>🌾</div>
						</div>
						<p className='text-yellow-600 text-sm mt-2'>gramos por 100g</p>
					</div>

					<div className='bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg'>
						<div className='flex justify-between items-center'>
							<div>
								<p className='text-green-600 text-sm font-medium'>GRASAS</p>
								<p className='text-4xl font-bold text-green-700'>
									{alimento.grasas}g
								</p>
							</div>
							<div className='text-5xl'>🥑</div>
						</div>
						<p className='text-green-600 text-sm mt-2'>gramos por 100g</p>
					</div>
				</div>

				{/* Información adicional */}
				<div className='border-t pt-6'>
					<h3 className='text-xl font-bold text-gray-800 mb-4'>
						Información Nutricional Completa
					</h3>
					<div className='space-y-2'>
						<div className='flex justify-between py-2 border-b'>
							<span className='text-gray-600'>Total de Calorías:</span>
							<span className='font-semibold'>{alimento.calorias} kcal</span>
						</div>
						<div className='flex justify-between py-2 border-b'>
							<span className='text-gray-600'>Proteínas:</span>
							<span className='font-semibold'>
								{alimento.proteinas}g (
								{Math.round(
									((alimento.proteinas * 4) / alimento.calorias) * 100
								)}
								%)
							</span>
						</div>
						<div className='flex justify-between py-2 border-b'>
							<span className='text-gray-600'>Carbohidratos:</span>
							<span className='font-semibold'>
								{alimento.carbohidratos}g (
								{Math.round(
									((alimento.carbohidratos * 4) / alimento.calorias) * 100
								)}
								%)
							</span>
						</div>
						<div className='flex justify-between py-2'>
							<span className='text-gray-600'>Grasas:</span>
							<span className='font-semibold'>
								{alimento.grasas}g (
								{Math.round(((alimento.grasas * 9) / alimento.calorias) * 100)}
								%)
							</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};
