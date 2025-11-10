export const Footer = () => {
	return (
		<footer className='bg-gray-800 text-white py-8 mt-auto'>
			<div className='container mx-auto px-4 max-w-4xl'>
				<div className='grid md:grid-cols-4 gap-4 text-center md:text-left'>
					<div className='md:border-r border-gray-600 md:pr-4'>
						<p className='text-sm text-gray-300'>Alumnos</p>
						<p className='font-semibold'>
							Asensio Diego, Diaz Diazs Sol, Marolla Elias
						</p>
					</div>
					<div className='md:border-r border-gray-600 md:px-4'>
						<p className='text-sm text-gray-300'>Materia</p>
						<p className='font-semibold'>Aplicaciones Híbridas</p>
					</div>
					<div className='md:border-r border-gray-600 md:px-4'>
						<p className='text-sm text-gray-300'>Profesor</p>
						<p className='font-semibold'>Jonathan Emanuel Cruz</p>
					</div>
					<div className='md:pl-4'>
						<p className='text-sm text-gray-300'>Comisión</p>
						<p className='font-semibold'>DWN4AV</p>
					</div>
				</div>
				<div className='text-center mt-6 text-gray-400 text-sm'>
					© 2024 API Nutrición - Parcial 2
				</div>
			</div>
		</footer>
	);
};
