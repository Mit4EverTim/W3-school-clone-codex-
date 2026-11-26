const lessons = {
  "scratch-intro": ["Scratch Introduction","Scratch is a visual programming language. You create programs by connecting colorful blocks instead of typing code.","Scratch helps beginners understand sequences, loops, events, and conditions.","Drag blocks into the coding area and click the green flag to run your project.","Scratch is a fun way to begin learning computational thinking."],
  "scratch-motion": ["Motion Blocks","Motion blocks control how a sprite moves on the stage.","move (10) steps\nturn clockwise (15) degrees\ngo to x: (0) y: (0)","Try changing the number of steps to make your sprite move farther."],
  "scratch-events": ["Events in Scratch","Event blocks start a script when something happens.","when green flag clicked\nsay [Hello!] for (2) seconds","Events can respond to clicks, key presses, and messages."],
  "scratch-project": ["Your First Scratch Project","Create a sprite that moves and introduces itself.","when green flag clicked\nmove (20) steps\nsay [Hello, world!] for (2) seconds","Add a sound or a second sprite to improve your project."],
  "html-intro": ["HTML Introduction","HTML stands for HyperText Markup Language. It is used to structure content on web pages.","<!DOCTYPE html>\n<html>\n<head>\n  <title>My First Page</title>\n</head>\n<body>\n  <h1>Hello World!</h1>\n  <p>This is my first paragraph.</p>\n</body>\n</html>","The browser reads HTML elements and displays them as a web page."],
  "html-elements": ["HTML Elements","An HTML element usually consists of an opening tag, content, and a closing tag.","<p>This is a paragraph.</p>\n<h1>This is a heading</h1>","Some elements, such as <img>, are void elements and do not have closing tags."],
  "html-headings": ["HTML Headings","HTML headings define titles and subtitles. There are six levels, from h1 to h6.","<h1>Main heading</h1>\n<h2>Subheading</h2>\n<h3>Smaller heading</h3>","Use heading levels in a logical order to organize your page."],
  "html-paragraphs": ["HTML Paragraphs","The p element defines a paragraph of text.","<p>HTML is used to create the structure of a web page.</p>\n<p>This is another paragraph.</p>","Browsers automatically add space before and after paragraphs."],
  "html-links": ["HTML Links","The a element creates a hyperlink. The href attribute tells the browser where to go.","<a href=\"https://example.com\">Visit Example</a>","You can link to another website, a page in your project, or a section on the same page."],
  "css-intro": ["CSS Introduction","CSS stands for Cascading Style Sheets. It controls how HTML elements look.","body {\n  background-color: lightblue;\n}\nh1 {\n  color: navy;\n}","CSS can change colors, fonts, spacing, borders, and page layouts."],
  "css-syntax": ["CSS Syntax","A CSS rule contains a selector and a declaration block.","p {\n  color: red;\n  font-size: 16px;\n}","The selector chooses the HTML element. Declarations set the styles."],
  "css-selectors": ["CSS Selectors","Selectors target the HTML elements you want to style.","p { color: blue; }\n.note { background: yellow; }\n#title { font-size: 32px; }","A dot selects a class and a hash selects an id."],
  "css-colors": ["CSS Colors","CSS supports named colors, hexadecimal values, RGB, and HSL.","h1 { color: tomato; }\np { color: #04AA6D; }\n.box { background: rgb(230, 240, 255); }","Choose colors with enough contrast to keep text readable."],
  "css-box": ["CSS Box Model","Every element is displayed as a box made up of content, padding, border, and margin.",".card {\n  width: 250px;\n  padding: 20px;\n  border: 2px solid green;\n  margin: 15px;\n}","The box model helps you understand the size and spacing of elements."],
  "javascript-intro": ["JavaScript Introduction","JavaScript makes web pages interactive. It can respond to clicks, update content, and work with data.","<button onclick=\"alert('Hello!')\">Click me</button>","JavaScript runs in the browser and works together with HTML and CSS."],
  "javascript-variables": ["JavaScript Variables","Variables store values that your program can use later. Use let or const to declare them.","let studentName = \"Asha\";\nconst score = 95;\nconsole.log(studentName, score);","Use const when you do not need to reassign a variable."],
  "javascript-functions": ["JavaScript Functions","A function is a reusable block of code that performs a task.","function greet(name) {\n  return \"Hello, \" + name;\n}\nconsole.log(greet(\"Sam\"));","Functions can accept parameters and return a result."],
  "javascript-events": ["JavaScript Events","Events let your code respond to user actions such as clicks and key presses.","document.querySelector(\"button\")\n  .addEventListener(\"click\", function() {\n    alert(\"Button clicked!\");\n  });","Using addEventListener keeps JavaScript behavior separate from HTML."],
  "javascript-dom": ["JavaScript DOM","The Document Object Model (DOM) represents the page so JavaScript can read and change it.","document.getElementById(\"demo\").textContent = \"Updated!\";","You can select elements, change their content, update styles, and create new elements."]
};
const courseLessons = {
  scratch:["scratch-intro","scratch-motion","scratch-events","scratch-project"],
  html:["html-intro","html-elements","html-headings","html-paragraphs","html-links"],
  css:["css-intro","css-syntax","css-selectors","css-colors","css-box"],
  javascript:["javascript-intro","javascript-variables","javascript-functions","javascript-events","javascript-dom"]
};
const content = document.getElementById("content");
const sidebar = document.getElementById("sidebar");
let currentLesson = null;
function courseFor(id){return id.split("-")[0] === "javascript" ? "javascript" : id.split("-")[0];}
function openCourse(course)
{
  const first=courseLessons[course]?.[0]; if(first) showLesson(first);
  document.querySelectorAll(".lesson-list").forEach(el=>el.classList.toggle("show",el.dataset.list===course));
  document.querySelectorAll(".course-heading").forEach(el=>el.classList.toggle("open",el.dataset.course===course));
}
function showLesson(id)
{
  const item=lessons[id]; if(!item)return;
  currentLesson=id; const course=courseFor(id), list=courseLessons[course], index=list.indexOf(id);
  document.querySelectorAll(".lesson-list a").forEach(a=>a.classList.toggle("active",a.dataset.lesson===id));
  document.querySelectorAll(".lesson-list").forEach(el=>el.classList.toggle("show",el.dataset.list===course));
  document.querySelectorAll(".course-heading").forEach(el=>el.classList.toggle("open",el.dataset.course===course));
  const code=item[2];
  content.innerHTML=`<div class="lesson-content"><div class="breadcrumb">Home &nbsp;›&nbsp; ${course[0].toUpperCase()+course.slice(1)} &nbsp;›&nbsp; Tutorial</div><div class="eyebrow">${course.toUpperCase()} TUTORIAL</div><h1>${item[0]}</h1><p>${item[1]}</p><div class="example"><h3>Example</h3><pre class="codebox"></pre><button class="try-btn" id="tryExample">Try it yourself</button><div id="exampleOutput"></div></div><h2>What you should know</h2><p>${item[3]||item[2]}</p><p>${item[4]||"Practice by changing the example and observing what happens."}</p><div class="lesson-nav"><button id="prevLesson" ${index===0?"disabled":""}>← Previous</button><button id="nextLesson" ${index===list.length-1?"disabled":""}>Next →</button></div></div>`;
  content.querySelector(".codebox").textContent=code;
  document.getElementById("prevLesson").onclick=()=>showLesson(list[index-1]);
  document.getElementById("nextLesson").onclick=()=>showLesson(list[index+1]);
  document.getElementById("tryExample").onclick=()=>{const out=document.getElementById("exampleOutput");out.innerHTML="<p><strong>Example preview:</strong> Open the browser developer tools or copy the code into your editor to run it.</p>";};
  sidebar.classList.remove("open");
  window.scrollTo({top:0,behavior:"smooth"});
}
function showHome(){
  currentLesson=null;
  content.innerHTML=`<div class="eyebrow">WELCOME TO CODESCHOOL</div><h1>Learn to Code</h1><p class="lead">Build your skills with simple tutorials, clear examples, and hands-on practice.</p><div class="search-wrap"><input id="searchInput" type="search" placeholder="Search a tutorial..." aria-label="Search tutorials"><button id="searchBtn">Search</button></div><h2 id="courses">Choose a course</h2><div class="course-grid"><article class="course-card scratch-card"><div class="course-icon">🧩</div><h3>Scratch</h3><p>Learn programming with colorful blocks, animations, and games.</p><button data-course="scratch">Start learning →</button></article><article class="course-card html-card"><div class="course-icon">&lt;/&gt;</div><h3>HTML</h3><p>Learn the structure and content of web pages.</p><button data-course="html">Start learning →</button></article><article class="course-card css-card"><div class="course-icon">🎨</div><h3>CSS</h3><p>Style web pages with colors, layouts, and responsive design.</p><button data-course="css">Start learning →</button></article><article class="course-card js-card"><div class="course-icon">JS</div><h3>JavaScript</h3><p>Make websites interactive with the language of the web.</p><button data-course="javascript">Start learning →</button></article></div><section class="learning-banner"><div><span class="eyebrow">YOUR LEARNING JOURNEY</span><h2>Learn at your own pace</h2><p>Choose a topic from the sidebar and work through each lesson step by step.</p></div><div class="banner-symbol">&lt; / &gt;</div></section><footer>CodeSchool demo project · Inspired by common online tutorial layouts. Not affiliated with W3Schools.</footer>`;
  bindDynamic();
}
function bindDynamic(){
  content.querySelectorAll("[data-course]").forEach(b=>b.addEventListener("click",()=>openCourse(b.dataset.course)));
  const search=document.getElementById("searchInput"), btn=document.getElementById("searchBtn");
  if(btn)btn.onclick=runSearch;
  if(search)search.addEventListener("keydown",e=>{if(e.key==="Enter")runSearch()});
}
function runSearch(){
  const q=(document.getElementById("searchInput")?.value||"").trim().toLowerCase();
  if(!q)return;
  const match=Object.entries(lessons).find(([id,v])=>(id+" "+v.join(" ")).toLowerCase().includes(q));
  if(match)showLesson(match[0]); else alert("No matching lesson found. Try Scratch, HTML, CSS, or JavaScript.");
}
document.querySelectorAll("[data-course]").forEach(b=>b.addEventListener("click",()=>openCourse(b.dataset.course)));
document.querySelectorAll("[data-lesson]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();showLesson(a.dataset.lesson)}));
document.querySelectorAll(".course-heading").forEach(b=>b.addEventListener("click",()=>{const list=document.querySelector(`[data-list="${b.dataset.course}"]`);list.classList.toggle("show");b.classList.toggle("open")}));
document.querySelectorAll('[data-page="home"]').forEach(a=>a.addEventListener("click",e=>{e.preventDefault();showHome();sidebar.classList.remove("open")}));
document.getElementById("menuToggle").onclick=()=>sidebar.classList.toggle("open");
document.getElementById("themeToggle").onclick=()=>document.body.classList.toggle("dark");
bindDynamic();