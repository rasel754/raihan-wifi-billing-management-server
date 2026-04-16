const fs = require('fs');
const path = require('path');

const walkSync = function(dir, filelist) {
  const files = fs.readdirSync(dir);
  filelist = filelist || [];
  files.forEach(function(file) {
    if (fs.statSync(path.join(dir, file)).isDirectory()) {
      filelist = walkSync(path.join(dir, file), filelist);
    }
    else {
      if (file.endsWith('.ts')) {
        filelist.push(path.join(dir, file));
      }
    }
  });
  return filelist;
};

const files = walkSync(path.join(__dirname, 'src', 'modules'));

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let originalContent = content;

  content = content.replace(/\.\.\/controllers\/([^\']+)\.controller/g, './$1.controller');
  content = content.replace(/\.\.\/services\/([^\']+)\.service/g, './$1.service');
  content = content.replace(/\.\.\/validations\/([^\']+)\.validation/g, './$1.validation');
  
  content = content.replace(/\.\.\/models\/([^\']+)\.model/g, (match, moduleName) => {
      const currentModule = path.basename(path.dirname(file));
      if (currentModule === moduleName) {
          return `./${moduleName}.model`;
      } else {
          return `../${moduleName}/${moduleName}.model`;
      }
  });

  content = content.replace(/\.\.\/middlewares\//g, '../../middlewares/');
  content = content.replace(/\.\.\/constants/g, '../../constants');
  content = content.replace(/\.\.\/config\//g, '../../config/');
  content = content.replace(/\.\.\/utils\//g, '../../utils/');

  if (content !== originalContent) {
      fs.writeFileSync(file, content, 'utf8');
      console.log(`Updated ${file}`);
  }
});
