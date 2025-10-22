#!/usr/bin/env node

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const distPath = path.join(__dirname, '../dist')

function formatBytes(bytes) {
	if (bytes === 0) return '0 Bytes'
	const k = 1024
	const sizes = ['Bytes', 'KB', 'MB', 'GB']
	const i = Math.floor(Math.log(bytes) / Math.log(k))
	return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

function analyzeBuild() {
	if (!fs.existsSync(distPath)) {
		process.stdout.write('❌ No dist directory found. Run the build first.\n')
		return
	}

	process.stdout.write('\n📊 Build Analysis Report\n')
	process.stdout.write('='.repeat(50) + '\n')

	const chunks = []
	let totalSize = 0

	function findJsFiles(dir) {
		const files = fs.readdirSync(dir)
		files.forEach((file) => {
			const filePath = path.join(dir, file)
			const stat = fs.statSync(filePath)
			if (stat.isDirectory()) findJsFiles(filePath)
			else if (file.endsWith('.js')) {
				const size = stat.size
				totalSize += size
				chunks.push({
					name: file,
					path: filePath.replace(distPath, ''),
					size: size,
					formattedSize: formatBytes(size),
				})
			}
		})
	}

	findJsFiles(distPath)

	chunks.sort((a, b) => b.size - a.size)

	process.stdout.write(`\n📦 Total JS chunks: ${chunks.length}\n`)
	process.stdout.write(`📏 Total JS size: ${formatBytes(totalSize)}\n`)
	process.stdout.write('\n📋 Chunk breakdown:\n')

	chunks.forEach((chunk, index) => {
		const percentage = ((chunk.size / totalSize) * 100).toFixed(1)
		process.stdout.write(`${index + 1}. ${chunk.name}\n`)
		process.stdout.write(`   Path: ${chunk.path}\n`)
		process.stdout.write(`   Size: ${chunk.formattedSize} (${percentage}%)\n`)
	})

	const largeChunks = chunks.filter((chunk) => chunk.size > 500 * 1024)
	if (largeChunks.length > 0) {
		process.stdout.write('\n⚠️  Large chunks detected (>500KB):\n')
		largeChunks.forEach((chunk) => {
			process.stdout.write(`   - ${chunk.name}: ${chunk.formattedSize}\n`)
		})
		process.stdout.write('\n💡 Consider further code splitting for these chunks.\n')
	} else process.stdout.write('\n✅ All chunks are under 500KB - good optimization!\n')

	const vendorChunks = chunks.filter(
		(chunk) => chunk.name.includes('vendor') || chunk.name.includes('chunk') || chunk.name.includes('index')
	)

	if (vendorChunks.length > 0) {
		process.stdout.write('\n🔧 Vendor chunks:\n')
		vendorChunks.forEach((chunk) => {
			process.stdout.write(`   - ${chunk.name}: ${chunk.formattedSize}\n`)
		})
	}

	process.stdout.write('\n' + '='.repeat(50) + '\n')
}

analyzeBuild()
