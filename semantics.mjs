/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/semantics.mjs                */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Jan 14 08:49:10 2026                          */
/*    Last change :  Mon Jan 26 16:25:25 2026 (serrano)                */
/*    Copyright   :  2026 Manuel Serrano                               */
/*    -------------------------------------------------------------    */
/*    Semantics rules                                                  */
/*=====================================================================*/

/*---------------------------------------------------------------------*/
/*    The module                                                       */
/*---------------------------------------------------------------------*/
export { MN, MI, MO, MOVER };
export { S_TERM, S_PAUSE, R_PAUSE, S_EMIT };

/*---------------------------------------------------------------------*/
/*    Math aliases ...                                                 */
/*---------------------------------------------------------------------*/
const MN = (attrs, v) => <math:mn class=${attrs?.class ?? "mn"}>${v}</math:mn>;
const MI = (attrs, v) => <math:mi class=${attrs?.class ?? "mi"}>${v}</math:mi>;
const MO = (attrs, v) => <math:mo class=${attrs?.class ?? "mo"}>${v}</math:mo>;
const MIT = (attrs, v) => <math:mtext class=${attrs?.class ?? "mi"}>${v}</math:mtext>;
const MOVER = (attrs, a, b) => <math:mover class=${attrs?.class ?? "mover"}>${a}${b}</math:mover>;

/*---------------------------------------------------------------------*/
/*    HAT ...                                                          */
/*---------------------------------------------------------------------*/
function HAT(attrs, n) {
   return <mover class="hat">${n}<mo>^</mo></mover>;
}

/*---------------------------------------------------------------------*/
/*    EMPTY ...                                                        */
/*---------------------------------------------------------------------*/
function EMPTY(attrs, n) {
   return <mo class="emptyset">&#x2205;</mo>
}

/*---------------------------------------------------------------------*/
/*    S_TERM ...                                                       */
/*---------------------------------------------------------------------*/
function S_TERM(attrs) {
   return <table class="semantics-rule s_term">
      <tr>
        <td class="before">
          <math><mit>k</mit></math>
        </td>
        <td class="transition">
          <math>
            <math:mstyle displaystyle="true">
              <math:mtable columnalign="center">
                <math:mtr>
                  <math:mtd colspan="3">
                    <mit class="mi k">k</mit><mo>&#x2260;</mo><mn>1</mn>
                  </math:mtd>
                </math:mtr>
                <math:mtr>
                  <math:mtd colspan="3">
                    <mo>____</mo>
                  </math:mtd>
                </math:mtr>
                <math:mtr>
                  <math:mtd>
                    <mit class="mi k">k</mit>
                  </math:mtd>
                  <math:mtd>
                    <math:mtable columalign="center">
                      <math:mtr>
                        <math:mtd>
                           <empty/>,<mit class="mi k">k</mit>
                        </math:mtd>
                      </math:mtr>
                      <math:mtr>
                        <math:mtd>
                           <empty/>,<mit>E</mit>
                        </math:mtd>
                      </math:mtr>
                    </math:mtable>
                  </math:mtd> 
                  <math:mtr>
                    <math:mtd>
                      <mo stretchy="true">&#x27F6;</mo>
                    </math:mtd>

		  </math:mtd>
                  <math:mtd>
                    <mit class="mi k">k</mit>
                  </math:mtd>
                </math:mtr>
              </math:mtable>
            </math:mstyle>
          </math>
        </td>
      <td class="before">
        <math><mit>k</mit></math>
      </td>
      <td class="mathfont name">(s-term)</td>
    </tr>
  </table>;
}

/*---------------------------------------------------------------------*/
/*    S_TERM ...                                                       */
/*---------------------------------------------------------------------*/
function S_TERM_OLD(attrs) {
   return <table class="semantics-rule s_term">
      <tr>
        <td class="before">
          <math><mit>k</mit></math>
        </td>
        <td class="transition">
          <math>
            <math:mstyle displaystyle="true">
              <math:mfrac linethickness="4px">>
                <math:mrow>
		  <math:mspace width="0.5em"/>
		  <mit class="mi k">k</mit><mo>&#x2260;</mo><mn>1</mn>
		  <math:mspace width="0.5em"/>
		</math:mrow>
                <math:mtable columnalign="center">
                  <math:mtr>
                    <math:mtd>
		      <empty/>,<mit class="mi k">k</mit>
		    </math:mtd>
                  </math:mtr>
                  <math:mtr>
                    <math:mtd>
                      <mo stretchy="true">&#x27F6;</mo>
                    </math:mtd>
                  </math:mtr>
                  <math:mtr>
                    <math:mtd><mit>E</mit></math:mtd>
                  </math:mtr>
                </math:mtable>
              </math:mfrac>
            </math:mstyle>
          </math>
        </td>
      <td class="before">
        <math><mit>k</mit></math>
      </td>
      <td class="mathfont name">(s-term)</td>
    </tr>
  </table>;
}

/*---------------------------------------------------------------------*/
/*    S_PAUSE ...                                                      */
/*---------------------------------------------------------------------*/
function S_PAUSE(attrs) {
   return <table class="semantics-rule s_pause">
      <tr>
        <td class="before">
          <math><mn>1</mn></math>
        </td>
        <td class="transition">
          <math>
            <math:mtable columnalign="center">
              <math:mtr>
                <math:mtd> <mo>&#x2205;</mo>,<mn class="k">1</mn></math:mtd>
              </math:mtr>
              <math:mtr>
                <math:mtd>
                  <mo stretchy="true">&#x27F6;</mo>
                </math:mtd>
              </math:mtr>
              <math:mtr>
                <math:mtd><mit>E</mit></math:mtd>
              </math:mtr>
            </math:mtable>
          </math>
        </td>
      <td class="after">
        <math><hat><mn>1</mn></hat></math>
      </td>
      <td class="mathfont name">(s-pause)</td>
    </tr>
  </table>;
}

/*---------------------------------------------------------------------*/
/*    R_PAUSE ...                                                      */
/*---------------------------------------------------------------------*/
function R_PAUSE(attrs) {
   return <table class="semantics-rule r_pause">
      <tr>
        <td class="before">
          <math><hat><mn>1</mn></hat></math>
        </td>
        <td class="transition">
          <math>
            <math:mtable columnalign="center">
              <math:mtr>
                <math:mtd> <mo>&#x2205;</mo>,<mn class="k">0</mn></math:mtd>
              </math:mtr>
              <math:mtr>
                <math:mtd>
                  <mo stretchy="true">&#x27F6;</mo>
                </math:mtd>
              </math:mtr>
              <math:mtr>
                <math:mtd><mit>E</mit></math:mtd>
              </math:mtr>
            </math:mtable>
          </math>
        </td>
      <td class="after">
        <math><mn class="mn no-hat">1</mn></math>
      </td>
      <td class="mathfont name">(r-pause)</td>
    </tr>
  </table>;
}

/*---------------------------------------------------------------------*/
/*    S_EMIT ...                                                       */
/*---------------------------------------------------------------------*/
function S_EMIT(attrs) {
   return <table class="semantics-rule s_emit">
      <tr>
        <td class="before">
          <math><mo>!</mo><mit>s</mit></math>
        </td>
        <td class="transition">
          <math>
            <math:mtable columnalign="center">
              <math:mtr>
                 <math:mtd> <mo>{</mo><mit class="s mi">s</mit><mo class="sup">+</mo><mo>}</mo>,<mn class="k">0</mn></math:mtd>
              </math:mtr>
              <math:mtr>
                <math:mtd>
                  <mo stretchy="true">&#x27F6;</mo>
                </math:mtd>
              </math:mtr>
              <math:mtr>
                <math:mtd><mit>E</mit></math:mtd>
              </math:mtr>
            </math:mtable>
          </math>
        </td>
        <td class="after">
          <math><mo>!</mo><mit>s</mit></math>
        </td>
        <td class="mathfont name">(s-emit)</td>
      </tr>
    </table>;
}
