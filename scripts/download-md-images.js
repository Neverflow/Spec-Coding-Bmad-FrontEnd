#!/usr/bin/env node

/**
 * 下载 docs/front-technical 目录下所有 md 文件中的 PNG 图片
 * 并将图片路径替换为本地路径
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 配置路径
const FRONT_TECHNICAL_DIR = path.join(__dirname, '../docs/front-technical');
const IMAGES_DIR = path.join(__dirname, '../docs/front-technical-images');

// 确保图片目录存在
if (!fs.existsSync(IMAGES_DIR)) {
  fs.mkdirSync(IMAGES_DIR, { recursive: true });
}

// 匹配 markdown 图片链接的正则表达式
// 支持格式: ![alt](url) 或 ![alt](url "title")
const IMAGE_REGEX = /!\[([^\]]*)\]\((https?:\/\/[^\)]+\.png[^\)]*)\)/gi;

/**
 * 从 URL 中提取文件名
 */
function getImageFileName(url, index) {
  try {
    // 尝试从 URL 中提取文件名
    const urlObj = new URL(url);
    const pathname = urlObj.pathname;
    const filename = path.basename(pathname);
    
    // 如果文件名存在且有效，使用它
    if (filename && filename.endsWith('.png')) {
      // 清理文件名，移除特殊字符
      const cleanName = filename.replace(/[^a-zA-Z0-9._-]/g, '_');
      return cleanName;
    }
    
    // 否则使用 URL 的哈希值
    const hash = Buffer.from(url).toString('base64')
      .replace(/[^a-zA-Z0-9]/g, '_')
      .substring(0, 32);
    return `image_${index}_${hash}.png`;
  } catch (e) {
    // 如果 URL 解析失败，使用索引和哈希
    const hash = Buffer.from(url).toString('base64')
      .replace(/[^a-zA-Z0-9]/g, '_')
      .substring(0, 32);
    return `image_${index}_${hash}.png`;
  }
}

/**
 * 下载单个图片
 */
function downloadImage(url, filePath) {
  try {
    console.log(`  下载: ${url}`);
    console.log(`  保存到: ${filePath}`);
    
    // 使用 curl 下载图片
    execSync(`curl -L -o "${filePath}" "${url}"`, {
      stdio: 'inherit',
      encoding: 'utf8'
    });
    
    console.log(`  ✓ 下载成功`);
    return true;
  } catch (error) {
    console.error(`  ✗ 下载失败: ${error.message}`);
    return false;
  }
}

/**
 * 处理单个 markdown 文件
 */
function processMarkdownFile(filePath) {
  const fileName = path.basename(filePath, '.md');
  const fileContent = fs.readFileSync(filePath, 'utf8');
  
  console.log(`\n处理文件: ${fileName}.md`);
  
  // 提取所有图片链接
  const images = [];
  let match;
  let index = 0;
  
  while ((match = IMAGE_REGEX.exec(fileContent)) !== null) {
    const altText = match[1];
    const imageUrl = match[2];
    images.push({
      altText,
      url: imageUrl,
      originalMatch: match[0],
      index: index++
    });
  }
  
  if (images.length === 0) {
    console.log('  未找到图片链接');
    return;
  }
  
  console.log(`  找到 ${images.length} 个图片链接`);
  
  // 下载所有图片并记录映射关系
  const imageMap = new Map();
  const downloadedImages = new Set(); // 用于去重
  
  images.forEach((image, idx) => {
    // 检查是否已经下载过相同的 URL
    if (downloadedImages.has(image.url)) {
      // 如果已经下载过，复用之前的文件名
      const existingPath = Array.from(imageMap.entries())
        .find(([url]) => url === image.url)?.[1];
      if (existingPath) {
        imageMap.set(image.url, existingPath);
        console.log(`  复用已下载的图片: ${existingPath}`);
        return;
      }
    }
    
    // 生成唯一的文件名
    let imageFileName = getImageFileName(image.url, idx);
    let finalPath = path.join(IMAGES_DIR, imageFileName);
    
    // 如果文件已存在，添加序号确保唯一性
    let counter = 1;
    const originalFileName = imageFileName;
    while (fs.existsSync(finalPath)) {
      const ext = path.extname(imageFileName);
      const nameWithoutExt = path.basename(imageFileName, ext);
      imageFileName = `${nameWithoutExt}_${counter}${ext}`;
      finalPath = path.join(IMAGES_DIR, imageFileName);
      counter++;
    }
    
    // 如果文件名没有变化，说明文件已存在，跳过下载
    if (imageFileName === originalFileName && fs.existsSync(finalPath)) {
      console.log(`  图片已存在，跳过下载: ${imageFileName}`);
    } else {
      // 下载图片
      if (!downloadImage(image.url, finalPath)) {
        return; // 下载失败，跳过
      }
    }
    
    // 生成相对路径（从 md 文件到图片的相对路径）
    // md 文件在 docs/front-technical，图片在 docs/front-technical-images
    // 相对路径应该是 ../front-technical-images/filename.png
    const relativePath = path.relative(
      FRONT_TECHNICAL_DIR,
      finalPath
    ).replace(/\\/g, '/'); // Windows 路径转 Unix 风格
    
    imageMap.set(image.url, relativePath);
    downloadedImages.add(image.url);
  });
  
  // 创建带 -local 后缀的新文件
  const newFileName = `${fileName}-local.md`;
  const newFilePath = path.join(FRONT_TECHNICAL_DIR, newFileName);
  
  // 替换所有图片链接为本地路径
  let newContent = fileContent;
  images.forEach((image) => {
    const localPath = imageMap.get(image.url);
    if (localPath) {
      // 替换原始链接为本地路径
      const newImageLink = `![${image.altText}](${localPath})`;
      newContent = newContent.replace(image.originalMatch, newImageLink);
    }
  });
  
  // 写入新文件
  fs.writeFileSync(newFilePath, newContent, 'utf8');
  console.log(`\n✓ 已创建本地版本: ${newFileName}`);
  console.log(`  原文件: ${fileName}.md`);
  console.log(`  新文件: ${newFileName}`);
}

/**
 * 主函数
 */
function main() {
  console.log('开始处理 markdown 文件...');
  console.log(`源目录: ${FRONT_TECHNICAL_DIR}`);
  console.log(`图片目录: ${IMAGES_DIR}`);
  
  // 读取所有 .md 文件
  const files = fs.readdirSync(FRONT_TECHNICAL_DIR)
    .filter(file => file.endsWith('.md') && !file.endsWith('-local.md'));
  
  if (files.length === 0) {
    console.log('未找到 markdown 文件');
    return;
  }
  
  console.log(`\n找到 ${files.length} 个 markdown 文件`);
  
  // 处理每个文件
  files.forEach(file => {
    const filePath = path.join(FRONT_TECHNICAL_DIR, file);
    try {
      processMarkdownFile(filePath);
    } catch (error) {
      console.error(`处理文件 ${file} 时出错:`, error.message);
    }
  });
  
  console.log('\n✓ 所有文件处理完成！');
}

// 运行主函数
main();

