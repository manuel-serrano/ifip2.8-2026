/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/title.js              */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Oct 14 14:24:34 2015                          */
/*    Last change :  Thu Jan  8 15:45:11 2026 (serrano)                */
/*    Copyright   :  2015-26 Manuel Serrano                            */
/*    -------------------------------------------------------------    */
/*    Talk title                                                       */
/*=====================================================================*/
"use hopscript";

/*---------------------------------------------------------------------*/
/*    import ...                                                       */
/*---------------------------------------------------------------------*/
import * as path from "path";
import { inriaSVG } from "../config.js";
import * as impress from "@hop/hopimpress";

export { title };

/*---------------------------------------------------------------------*/
/*    title ...                                                        */
/*---------------------------------------------------------------------*/
const title = <impress.slide title="title">
   <div class="title-block-title">
   <div>Math,</div>
   <div class="self">Programs,</div> 
      <div>and <span class="important">Electricity</span></div>
   </div>
   
   <div class="title-block-authors">
   <span class="title-conf">Manuel Serrano - Robby Findler</span>
   </div>
   
   <div class="title-block-location">
      <span class="title-conf">2026</span>
   </div>
</impress.slide>

/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
title.css = <style>
.body {
   color: var(--grey);
   background-color: var(--background);
   position: absolute;
}

.title-block-title {
   color: var(--greydark);
   text-align: center;
   margin-left: auto;
   margin-right: auto;
   margin-top: 1ex;
   font-size: 130%;
   font-weight: bold;
}

.title-block-authors {
   color: var(--grey);
   border-top: 2px solid var(--grey);
   width: 15em;
   right: 0;
   left: 0;
   font-size: 50%;
   height: 2ex;
   margin-left: auto;
   margin-right: auto;
   text-align: center;
   bottom: 4ex;
   position: absolute;
}

.title-block-location {
   color: var(--grey);
   bottom: 0;
   right: 0;
   font-size: 50%;
   width: 100%;
   height: 1ex;
   margin-left: auto;
   margin-right: auto;
   text-align: center;
   bottom: 3ex;
   position: absolute;
}
</style>;

