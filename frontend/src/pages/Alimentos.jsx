import {useState, useEffect} from "react";
import {alimentoService} from "../services/alimentoService";
import {AlimentoCard} from "../components/Alimentos/AlimentoCard";

export const Alimentos = () => {
	const [alimentos, setAlimentos] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const [searchTerm, setSearchTerm] = useState("");
	const [filters, setFilters] = useState({
		minCalorias: "",
		maxCalorias: "",
		minProteinas: "",
		maxProteinas: "",
	});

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
			console.error(err);
		} finally {
			setLoading(false);
		}
	};

	const handleSearch = async (e) => {
		e.preventDefault();
		if (!searchTerm.trim()) {
			loadAlimentos();
			return;
		}

		try {
			setLoading(true);
			const response = await alimentoService.search(searchTerm);
			setAlimentos(response.data || response);
		} catch (err) {
			setError("Error en la búsqueda");
		} finally {
			setLoading(false);
		}
	};

	const handleFilter = async (e) => {
		e.preventDefault();

		const activeFilters = {};
		Object.keys(filters).forEach((key) => {
			if (filters[key]) {
				activeFilters[key] = filters[key];
			}
		});

		if (Object.keys(activeFilters).length === 0) {
			loadAlimentos();
			return;
		}

		try {
			setLoading(true);
			const response = await alimentoService.filter(activeFilters);
			setAlimentos(response.data || response);
		} catch (err) {
			setError("Error al filtrar alimentos");
		} finally {
			setLoading(false);
		}
	};

	const handleFilterChange = (e) => {
		setFilters({
			...filters,
			[e.target.name]: e.target.value,
		});
	};

	const clearFilters = () => {
		setFilters({
			minCalorias: "",
			maxCalorias: "",
			minProteinas: "",
			maxProteinas: "",
		});
		setSearchTerm("");
		loadAlimentos();
	};

	if (loading && alimentos.length === 0) {
		return (
			<div className='flex justify-center items-center min-h-screen'>
				<div className='animate-spin rounded-full h-12 w-12 border-b-2 border-green-600'></div>
			</div>
		);
	}

	return (
		<div className='container mx-auto px-4 py-8'>
			<h1 className='text-4xl font-bold text-gray-800 mb-8'>
				Catálogo de Alimentos
			</h1>

			{/* Búsqueda */}
			<div className='bg-white rounded-lg shadow-md p-6 mb-8'>
				<form onSubmit={handleSearch} className='mb-6'>
					<label className='block text-gray-700 font-medium mb-2'>
						Buscar por nombre
					</label>
					<div className='flex gap-2'>
						<input
							type='text'
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
							placeholder='Ej: Pollo, Arroz, Manzana...'
							className='flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500'
						/>
						<button
							type='submit'
							className='bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition'
						>
							Buscar
						</button>
					</div>
				</form>

				{/* Filtros */}
				<form onSubmit={handleFilter}>
					<label className='block text-gray-700 font-medium mb-2'>
						Filtrar por valores nutricionales
					</label>
					<div className='grid grid-cols-2 md:grid-cols-4 gap-4 mb-4'>
						<input
							type='number'
							name='minCalorias'
							value={filters.minCalorias}
							onChange={handleFilterChange}
							placeholder='Min. Calorías'
							className='px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500'
						/>
						<input
							type='number'
							name='maxCalorias'
							value={filters.maxCalorias}
							onChange={handleFilterChange}
							placeholder='Max. Calorías'
							className='px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500'
						/>
						<input
							type='number'
							name='minProteinas'
							value={filters.minProteinas}
							onChange={handleFilterChange}
							placeholder='Min. Proteínas'
							className='px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500'
						/>
						<input
							type='number'
							name='maxProteinas'
							value={filters.maxProteinas}
							onChange={handleFilterChange}
							placeholder='Max. Proteínas'
							className='px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500'
						/>
					</div>
					<div className='flex gap-2'>
						<button
							type='submit'
							className='bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition'
						>
							Aplicar Filtros
						</button>
						<button
							type='button'
							onClick={clearFilters}
							className='bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition'
						>
							Limpiar
						</button>
					</div>
				</form>
			</div>

			{/* Error */}
			{error && (
				<div className='bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4'>
					{error}
				</div>
			)}

			{/* Resultados */}
			<div className='mb-4'>
				<p className='text-gray-600'>
					{alimentos.length} alimento{alimentos.length !== 1 ? "s" : ""}{" "}
					encontrado{alimentos.length !== 1 ? "s" : ""}
				</p>
			</div>

			{/* Grid de alimentos */}
			{loading ? (
				<div className='flex justify-center py-12'>
					<div className='animate-spin rounded-full h-12 w-12 border-b-2 border-green-600'></div>
				</div>
			) : alimentos.length === 0 ? (
				<div className='text-center py-12'>
					<p className='text-gray-500 text-lg'>No se encontraron alimentos</p>
				</div>
			) : (
				<div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
					{alimentos.map((alimento) => (
						<AlimentoCard
							key={alimento._id}
							alimento={alimento}
							showActions={false}
						/>
					))}
				</div>
			)}
		</div>
	);
};
