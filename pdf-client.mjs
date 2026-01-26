/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/pdf-client.mjs               */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Fri Jan 23 08:28:59 2026                          */
/*    Last change :  Mon Jan 26 08:09:06 2026 (serrano)                */
/*    Copyright   :  2026 Manuel Serrano                               */
/*    -------------------------------------------------------------    */
/*    PDF.js client wrapper                                            */
/*=====================================================================*/

/*---------------------------------------------------------------------*/
/*    The module                                                       */
/*---------------------------------------------------------------------*/
import { getDocument } from "pdfjs.mjs";

export { init, load, showPage };

/*---------------------------------------------------------------------*/
/*    pdfjsLib ...                                                     */
/*---------------------------------------------------------------------*/
const { pdfjsLib } = globalThis;

/*---------------------------------------------------------------------*/
/*    fileMap ...                                                      */
/*---------------------------------------------------------------------*/
const fileMap = {};
/*---------------------------------------------------------------------*/
/*    init ...                                                         */
/*---------------------------------------------------------------------*/
function init(map) {
   Object.assign(fileMap, map);

   pdfjsLib.GlobalWorkerOptions.workerSrc = 'pdf.worker.mjs';
}

/*---------------------------------------------------------------------*/
/*    load ...                                                         */
/*---------------------------------------------------------------------*/
function load(file) {
   return pdfjsLib.getDocument(fileMap[file]).promise;
};

/*---------------------------------------------------------------------*/
/*    showPage ...                                                     */
/*---------------------------------------------------------------------*/
function showPage(pdf, canvasId, pageNum, opts) {
   pdf.getPage(pageNum)
      .then(page => {
	 const canvas = document.getElementById(canvasId);
	 const context = canvas.getContext("2d");

	 const viewport = page.getViewport({scale: opts?.scale ?? 1});
	 const renderViewport = viewport.clone({
	    offsetX: opts?.x ?? 0,
	    offsetY: opts?.y ?? 0
	 });

	 const renderContext = {
	    canvasContext: context,
	    viewport: renderViewport
	 };
		  
	 return page.render(renderContext);
      });
}
