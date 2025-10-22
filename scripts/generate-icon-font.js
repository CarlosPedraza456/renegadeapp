import svgtofont from 'svgtofont'
import path from 'node:path'
import fs from 'node:fs'
import { optimize } from 'svgo'


// Remove XML and DOCTYPE tags
async function migrateToSvg2Font(srcDir, distDir, fontName) {
	try {
		// Check if the icon contains strokes
		const files = fs.readdirSync(srcDir)
		const iconsWithStrokes = []

		for (const file of files) {
			if (path.extname(file).toLowerCase() === '.svg') {
				const filePath = path.join(srcDir, file)
				let svgContent = fs.readFileSync(filePath, 'utf8')

				if (svgContent.includes('stroke=')) {
					iconsWithStrokes.push(file)
				} else {
					// remove colors
					const result = optimize(svgContent, {
						path: filePath,
						plugins: [
							{name: 'removeXMLProcInst'},
							{
								name: 'removeAttrs',
								params: {
									attrs: '(fill|stroke)',
								},
							},
						],
					})
					svgContent = result.data
					fs.writeFileSync(filePath, svgContent)
				}
			}
		}

		if (iconsWithStrokes.length > 0) {
			// Move icons with strokes to a separate folder
			const strokeIconsDir = path.join(srcDir, 'icons_with_strokes')
			if (!fs.existsSync(strokeIconsDir)) fs.mkdirSync(strokeIconsDir)

			for (const icon of iconsWithStrokes) {
				const iconSrcPath = path.join(srcDir, icon)
				const iconDestPath = path.join(strokeIconsDir, icon)
				fs.renameSync(iconSrcPath, iconDestPath)
			}

			throw new Error(
				`\n\x1b[31mThe following icons contain strokes and have been moved to '${strokeIconsDir}':\n${iconsWithStrokes.join(
					'\n'
				)}\x1b[0m`
			)
		}

		// Use svg2font options to handle canvas, centering, and resizing.
		await svgtofont({
			src: srcDir,
			dist: distDir,
			fontName: fontName,
			classNamePrefix: 'icon',
			css: true,
			svgicons2svgfont: {
				centerHorizontally: true, // Center the icon
				normalize: true, // Resize icon to fit canvas (makes all icons the same height)
				fontHeight: 1000, // You might need to adjust this. 1000 is a common value.
			},
			website: {
				title: 'Renegade icons',
				index: 'font-class',
				template: 'src/assets/template.njk',
				links: [
				],
			},
		})

		console.log('Font generation completed!')

		// Log a link to open the generated website (index.html)
		const websitePath = path.join(distDir, 'index.html')
		console.log(`\n\x1b[32mIcons preview available at: file://${websitePath}\x1b[0m`)
	} catch (error) {
		console.error('Error during font generation:', error)
	}
}

const sourceDirectory = path.resolve(process.cwd(), 'assets/icons')
const outputDirectory = path.resolve(process.cwd(), 'src/assets/fonts/icons')
const fontName = 'icomoon'

migrateToSvg2Font(sourceDirectory, outputDirectory, fontName)
