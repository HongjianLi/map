#!/usr/bin/env node
import fs from 'fs/promises';
const cityCodeArr = await fs.readFile('code.json').then(JSON.parse);
const isoCodeMap = {}, wthCodeMap = {};
cityCodeArr.forEach(cityCode => {
	const keys = Object.keys(cityCode);
	console.assert([1, 2].includes(keys.length), '[1, 2].includes(keys.length)', keys.length, cityCode);
	console.assert(keys[0] === 'city');
	const { city, code } = cityCode;
	const isoCode = city.substring(0, 2); // Country code, defined by ISO 3116.
	if (keys.length === 2) {
		console.assert(keys[1] === 'code');
		console.assert(typeof code === 'string', `typeof code === 'string'`, typeof code, cityCode);
		console.assert(code.length === 9, 'code.length === 9', code.length, cityCode);
		const wthCode = code.substring(0, 3);
		if (isoCodeMap[isoCode]) {
			// The 2-letter ISO 3116 country code should correspond to the 3-digit country code defined by weather.com.cn, with the following exceptions:
			// * { city: 'IDKB Kalimantan Barat', code: '105160100' } ID: 111, MY: 105. The capital of Kalimantan Barat, Indonesia is Pontianak 坤甸, but is missing in weather.com.cn. Previously used 105160100 印度尼西亚>巴罗（Paloh） instead, located at the border with Malaysia.
			// * { city: 'AFZAB Zabul', code: '114540100' } AF: 155, PK: 114. The capital of Zabul, Afghanistan is Qalāt-e Ġilzay 卡拉特吉尔扎伊, but is missing in weather.com.cn. Previously used 114540100 巴基斯坦>卡拉特（Kalat） instead. 
			// * { city: 'UZXO Khorezm', code: '140080100' } UZ: 115, TM: 140. The capital of Khorezm (Xorazm Region), Uzbekistan is Urgench 乌尔根奇, but is coded as 140080100 by weather.com.cn. The city is located at the border with Turkmenistan.
			console.assert(isoCodeMap[isoCode] === wthCode, 'isoCodeMap[isoCode] === wthCode', isoCodeMap[isoCode], wthCode, cityCode);
		} else {
			isoCodeMap[isoCode] = wthCode;
		}
		if (wthCodeMap[code]) {
			// Each 3-digit country code defined by weather.com.cn should correspond to just one province, with the following exceptions:
			// * { city: 'KGGB Bishkek (city)', code: '144010100' } { city: 'KGC Chui', code: '144010100' } Chüy is the northernmost region of Kyrgyzstan, surrounding the national capital Bishkek. Its administrative center is Bishkek. Previously 144010100 吉尔吉斯斯坦>比什凯克（Bischkek） was used for KGC Chui, but now changed to 144020100 吉尔吉斯斯坦>托克马克（Tokmak）.
			console.log('code existed', code, wthCodeMap[code], cityCode);
		} else {
			wthCodeMap[code] = cityCode;
		}
	}
});
