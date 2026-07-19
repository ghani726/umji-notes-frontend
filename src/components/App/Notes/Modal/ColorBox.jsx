const ColorBox = ({ COLORS, selectedColor, handleColorChange }) => {
	return (
		<fieldset className="flex border-2 border-secondary-600 w-full rounded-2xl p-3 gap-2 justify-start items-center flex-wrap">
			<legend className="px-2 text-secondary-600">Color:</legend>
			{COLORS.map((color) => (
				<label
					key={color.id}
					className="relative cursor-pointer inline-block h-8 w-8"
				>
					<input
						type="radio"
						name="colors"
						value={color.name}
						checked={selectedColor === color.name}
						onChange={handleColorChange}
						className="peer hidden"
					/>
					<div
						className={`rounded-lg min-h-8 min-w-8 ${color.lightBg} ${color.darkBg} peer-checked:ring-2 peer-checked:ring-black dark:peer-checked:ring-white`}
						title={color.name}
					></div>
				</label>
			))}
		</fieldset>
	);
};

export default ColorBox;
