const MIME_TYPE = "image/jpeg";
const QUALITY = 0.7;
const img = new Image();
const input = document.getElementById("img-input");

input.onchange = function (ev) {
	const file = ev.target.files[0]; // get the file
	const blobURL = URL.createObjectURL(file);
	img.src = blobURL;
	img.onerror = function () {
		URL.revokeObjectURL(this.src);
		// Handle the failure properly
		console.log("Cannot load image");
	};
	img.onload = function () {
	URL.revokeObjectURL(this.src);
	//a url with the paths to saved them 	
		document.getElementById("root").append(resize(img,400,480));
	};
}

function resize(img,width,height){
	const [newWidth, newHeight] = calculateSize(img, width, height);
	const canvas = document.createElement("canvas");
	canvas.width = newWidth;
	canvas.height = newHeight;
	const ctx = canvas.getContext("2d");
	ctx.drawImage(img, 0, 0, newWidth, newHeight);
	canvas.toBlob(
		(blob) => {
			// Handle the compressed image. es. upload or save in local state
			displayInfo("Original file", file);
			displayInfo("Compressed file", blob);
		},
		MIME_TYPE,
			QUALITY,
		);
	return canvas;	
}

function setupHighDpiCanvas(canvas, width, height) {
  const dpr = window.devicePixelRatio || 1;

  // Set display size (CSS pixels)
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;

  // Scale internal pixel buffer
  canvas.width = width * dpr;
  canvas.height = height * dpr;

  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  return ctx;
}
function downloadCanvasSync(canvas, filename = 'download.png') {
  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function calculateSize(img, maxWidth, maxHeight) {
	let width = img.width;
	let height = img.height;
	// calculate the width and height, constraining the proportions
	if (width > height) {
		if (width > maxWidth) {
			height = Math.round((height * maxWidth) / width);
			width = maxWidth;
		}
	} else {
		if (height > maxHeight) {
			width = Math.round((width * maxHeight) / height);
			height = maxHeight;
		}
	}
	return [width, height];
}

// Utility functions for demo purpose

function displayInfo(label, file) {
	const p = document.createElement("p");
	p.innerText = `${label} - ${readableBytes(file.size)}`;
	document.getElementById("root").append(p);
}

function readableBytes(bytes) {
	const i = Math.floor(Math.log(bytes) / Math.log(1024)),
		sizes = ["B", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
	return (bytes / Math.pow(1024, i)).toFixed(2) + " " + sizes[i];
}

//-------------------------------------------------
const todoList = document.getElementById('act-list');

//Insert a new activity
const addTask = () => {
    const taskItem = createTaskItem(taskText);
    todoList.appendChild(taskItem);
};

//Create new activity
const createTaskItem = (taskText) => {
  const taskItem = document.createElement('li');
  taskItem.className = 'act-item';

  const taskTextSpan = document.createElement('span');
  taskTextSpan.textContent = taskText;


  const checkbox = document.createElement('span');
  checkbox.type = 'label';
  checkbox.classList.add('checkbox');

  const downloadBtn = document.createElement('button');
  downloadBtn.textContent = 'Download';
  downloadBtn.classList.add('download-btn');
  downloadBtn.addEventListener('click', downloadTask);

  taskItem.appendChild(checkbox);
  taskItem.appendChild(taskTextSpan);
  taskItem.appendChild(downloadBtn);
  return taskItem;
};

//Download tasks
const downloadTask = (event) => {
  	const taskItem = event.target.parentNode;
	createTaskItem(event.target.parentNode.taskText)
  	let li = event.target.closest('li'); // get reference by using closest
  	let nodes = Array.from( li.closest('ul').children ); // get array
  	let index = nodes.indexOf( li );  
	alert(index);
	switch(index) {
		case 0:
			downloadCanvasSync(resize(img,	512	,	512	), ' android_play_store_512.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	72	,	72	), '	android_res_mipmap-hdpi_ic_launcher.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	162	,	162	), '	android_res_mipmap-hdpi_ic_launcher_background.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	162	,	162	), '	android_res_mipmap-hdpi_ic_launcher_foreground.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	162	,	162	), '	android_res_mipmap-hdpi_ic_launcher_monochrome.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	48	,	48	), '	android_res_mipmap-mdpi_ic_launcher.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	108	,	108	), '	android_res_mipmap-mdpi_ic_launcher_background.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	108	,	108	), '	android_res_mipmap-mdpi_ic_launcher_foreground.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	108	,	108	), '	android_res_mipmap-mdpi_ic_launcher_monochrome.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	96	,	96	), '	android_res_mipmap-xhdpi_ic_launcher.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	216	,	216	), '	android_res_mipmap-xhdpi_ic_launcher_background.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	216	,	216	), '	android_res_mipmap-xhdpi_ic_launcher_foreground.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	216	,	216	), '	android_res_mipmap-xhdpi_ic_launcher_monochrome.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	144	,	144	), '	android_res_mipmap-xxhdpi_ic_launcher.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	324	,	324	), '	android_res_mipmap-xxhdpi_ic_launcher_background.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	324	,	324	), '	android_res_mipmap-xxhdpi_ic_launcher_foreground.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	324	,	324	), '	android_res_mipmap-xxhdpi_ic_launcher_monochrome.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	192	,	192	), '	android_res_mipmap-xxxhdpi_ic_launcher.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	432	,	432	), '	android_res_mipmap-xxxhdpi_ic_launcher_background.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	432	,	432	), '	android_res_mipmap-xxxhdpi_ic_launcher_foreground.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	432	,	432	), '	android_res_mipmap-xxxhdpi_ic_launcher_monochrome.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	320	,	180	), '	androidtv_res_drawable-xhdpi_tv_banner.png	'	, 'image/jpeg', 0.8);
		break;
		case 1:
		//ios 
			downloadCanvasSync(resize(img,	40	,	40	), '	ios_AppIcon-20@2x.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	40	,	40	), '	ios_AppIcon-20@2x~ipad.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	60	,	60	), '	ios_AppIcon-20@3x.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	20	,	20	), '	ios_AppIcon-20~ipad.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	29	,	29	), '	ios_AppIcon-29.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	58	,	58	), '	ios_AppIcon-29@2x.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	58	,	58	), '	ios_AppIcon-29@2x~ipad.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	87	,	87	), '	ios_AppIcon-29@3x.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	29	,	29	), '	ios_AppIcon-29~ipad.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	80	,	80	), '	ios_AppIcon-40@2x.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	80	,	80	), '	ios_AppIcon-40@2x~ipad.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	120	,	120	), '	ios_AppIcon-40@3x.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	40	,	40	), '	ios_AppIcon-40~ipad.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	120	,	120	), '	ios_AppIcon-60@2x~car.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	180	,	180	), '	ios_AppIcon-60@3x~car.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	167	,	167	), '	ios_AppIcon-83.5@2x~ipad.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	120	,	120	), '	ios_AppIcon@2x.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	152	,	152	), '	ios_AppIcon@2x~ipad.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	180	,	180	), '	ios_AppIcon@3x.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	1024	,	1024	), '	ios_AppIcon~ios-marketing.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	76	,	76	), '	ios_AppIcon~ipad.png	'	, 'image/jpeg', 0.8);
		break;
	 	case 2:
					//mac os 
			downloadCanvasSync(resize(img,	1024	,	1024	), '	macos_AppIcon1024.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	128	,	128	), '	macos_AppIcon128.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	16	,	16	), '	macos_AppIcon16.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	256	,	256	), '	macos_AppIcon256.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	32	,	32	), '	macos_AppIcon32.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	512	,	512	), '	macos_AppIcon512.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	64	,	64	), '	macos_AppIcon64.png	'	, 'image/jpeg', 0.8);
			break;

		case 3:
		//tv os 
			downloadCanvasSync(resize(img,	400	,	240	), '	tvos_1x_background.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	400	,	240	), '	tvos_1x_foreground.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	800	,	480	), '	tvos_2x_background.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	800	,	480	), '	tvos_2x_foreground.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	1280	,	768	), '	tvos_app_store_icon.png	'	, 'image/jpeg', 0.8);
			break;
		case 4:
		//watch os 
			downloadCanvasSync(resize(img,	216	,	216	), '	watchos_AppIcon-108@2x~watch.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	48	,	48	), '	watchos_AppIcon-24@2x~watch.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	55	,	55	), '	watchos_AppIcon-27.5@2x~watch.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	58	,	58	), '	watchos_AppIcon-29@2x~watch.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	87	,	87	), '	watchos_AppIcon-29@3x~watch.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	80	,	80	), '	watchos_AppIcon-40@2x~watch.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	88	,	88	), '	watchos_AppIcon-44@2x~watch.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	100	,	100	), '	watchos_AppIcon-50@2x~watch.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	172	,	172	), '	watchos_AppIcon-86@2x~watch.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	196	,	196	), '	watchos_AppIcon-98@2x~watch.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	1024	,	1024	), '	watchos_AppIcon~watch-marketing.png	'	, 'image/jpeg', 0.8);
			break;
		case 5:
		//web icons
			downloadCanvasSync(resize(img,	180	,	180	), '	web_apple-touch-icon.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	16	,	16	), '	web_favicon.ico	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	192	,	192	), '	web_icon-192-maskable.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	192	,	192	), '	web_icon-192.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	512	,	512	), '	web_icon-512-maskable.png	'	, 'image/jpeg', 0.8);
			downloadCanvasSync(resize(img,	512	,	512	), '	web_icon-512.png	'	, 'image/jpeg', 0.8);
		default:
			alert('No task found');
		break;	
	}
	reload()
}

//Make state of task as finished 
const toggleTask = (event) => {
  const taskItem = event.target.parentNode;
  console.log(taskItem);
  taskItem.classList.toggle('completed');
};

todoList.addEventListener('change', toggleTask);
//Stuff to do after work on task
const initalTasks = ['Android','ios', 'macOs', 'tvOs', 'watchOs', 'web' ];

initalTasks.forEach((task) => {
  const taskItem = createTaskItem(task);
  todoList.appendChild(taskItem);
});