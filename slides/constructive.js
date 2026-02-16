/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/constructive.js       */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Oct 14 14:24:34 2015                          */
/*    Last change :  Mon Feb 16 08:13:29 2026 (serrano)                */
/*    Copyright   :  2015-26 Manuel Serrano                            */
/*    -------------------------------------------------------------    */
/*    The proof inside loop                                            */
/*=====================================================================*/
"use hopscript";

/*---------------------------------------------------------------------*/
/*    import ...                                                       */
/*---------------------------------------------------------------------*/
import * as path from "path";
import { inriaSVG } from "../config.js";
import * as impress from "hopimpress-0.6.*.hz";

export { constructive };

/*---------------------------------------------------------------------*/
/*    constructive ...                                                 */
/*---------------------------------------------------------------------*/
const constructive = <impress.slide title="Constructive">
   
   <script type="module">
     import { load as loadPDF, showPage } from "pdf-client.mjs";
     const scale = 2;

     loadPDF("pdf/book.pdf")
	.then(pdf => {
	   showPage(pdf, "constructive-title", 1, { scale, x: -0, y: -400 });
	   showPage(pdf, "constructive-chapter1", 10, { scale, x: -0, y: -400 });
	   showPage(pdf, "constructive-chapter2", 20, { scale, x: -0, y: -400 });
	   showPage(pdf, "constructive-chapter3", 28, { scale, x: -0, y: -400 });
	   showPage(pdf, "constructive-chapter4", 30, { scale, x: -0, y: -400 });
	   showPage(pdf, "constructive-chapter5", 36, { scale, x: -0, y: -400 });
	   showPage(pdf, "constructive-chapter6", 64, { scale, x: 100, y: -300 });
	   showPage(pdf, "constructive-chapter7", 36, { scale, x: -0, y: -400 });
	   showPage(pdf, "constructive-chapter8", 86, { scale, x: 100, y: -300 });
	   showPage(pdf, "constructive-transition", 87, { scale, x: -10, y: -150 });
	   showPage(pdf, "constructive-rules", 91, { scale, x: 0, y: -450 });
	   showPage(pdf, "constructive-chapter9", 100, { scale, x: -0, y: -400 });
	   showPage(pdf, "constructive-circuit", 104, { scale, x: 100, y: -300 });
	})
	.catch(e => {
	   console.error("*** ERROR: ", e.toString());
	});
   </script>
   
   <div class="container">
     <div class="pages" step="0-8">
       <div class="page">
         <canvas id="constructive-title" width="1300" height="990"/>
       </div>
       <div class="page">
         <canvas id="constructive-chapter1" width="1300" height="990"/>
       </div>
       <div class="page">
         <canvas id="constructive-chapter2" width="1300" height="990"/>
       </div>
       <div class="page">
         <canvas id="constructive-chapter3" width="1300" height="990"/>
       </div>
       <div class="page">
         <canvas id="constructive-chapter4" width="1300" height="990"/>
       </div>
       <div class="page">
         <canvas id="constructive-chapter5" width="1300" height="990"/>
       </div>
       <div class="page">
         <canvas id="constructive-chapter6" width="1300" height="990"/>
       </div>
       <div class="page">
         <canvas id="constructive-chapter7" width="1300" height="990"/>
       </div>
       <div class="page">
         <canvas id="constructive-chapter8" width="1300" height="990"/>
       </div>
       <div class="page">
         <canvas id="constructive-transition" width="1300" height="990"/>
       </div>
       <div class="page">
         <canvas id="constructive-rules" width="1300" height="990"/>
       </div>
       <div class="page">
         <canvas id="constructive-chapter9" width="1300" height="990"/>
       </div>
       <div class="page">
         <canvas id="constructive-circuit" width="1300" height="990"/>
       </div>
     </div>
   </div>
</impress.slide>;

/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
constructive.css = <style>
.body {
   text-align: center;
}

canvas {
   background: #fff;
}

div.container {
   border: 1px solid var(--border);
   overflow: hidden;
   position: relative;
   top: 0.8ex;
   bottom: 0;
   height: 90%;
   width: 1300px;
   margin-left: auto;
   margin-right: auto;
   background: #fff;
}

.pages {
   text-wrap: nowrap;
   position: absolute;
   top: 0;
   left: 0;
   margin: 0;
   padding: 0;
   transition: 1s all;
}

.page {
   text-align: center;
   display: inline-block;
   padding-right: 16px;
}

[data-step="1"] .pages {
   left: calc(-1300px*6 - 32px*6 - 2px*6);      
}

[data-step="2"] .pages {
   left: calc(-1300px*8 - 32px*8 - 2px*8);      
}

[data-step="3"] .pages {
   left: calc(-1370px*8 - 32px*8 - 2px*8);      
   transform-origin: center center;
   transform: scale(3) translate(-1350px, 20px);
}

[data-step="4"] .pages,
[data-step="5"] .pages {
   left: calc(-1300px*9 - 32px*9 - 2px*9);      
}

[data-step="5"] .pages {
   transition: 1s all;
   transform-origin: center center;
   transform: scale(1.5) translate(-1350px, 20px);
}

[data-step="6"] .pages,
[data-step="7"] .pages {
   left: calc(-1300px*10 - 32px*10 - 2px*10);      
}

[data-step="7"] .pages {
   transition: 1s all;
   transform-origin: center center;
   transform: scale(1.5) translate(-1850px, -100px);
}

[data-step="8"] .pages {
   left: calc(-1300px*12 - 32px*12 - 2px*12);      
}
</style>;

