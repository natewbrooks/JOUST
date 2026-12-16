import { useEffect, useState, useRef } from 'react';
import TextBold from './TextBold';
import { getAssetPath } from '../../utils/AssetPath';

function CrossedLances() {
	return (
		<>
			<div className={`w-[120px] h-[120px] relative  z-50`}>
				<img
					src={getAssetPath('/ui/BlueLance.svg')}
					className={`absolute top-0`}
				/>
				<img
					src={getAssetPath('/ui/RedLance.svg')}
					className={`absolute top-0`}
				/>
			</div>
		</>
	);
}

export default CrossedLances;
