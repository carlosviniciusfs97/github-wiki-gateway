// ==UserScript==
// @name         github-wiki-gateway
// @namespace    https://github.com/carlosviniciusfs97/github-wiki-gateway
// @version      2.1.0
// @author       carlosviniciusfs97
// @description  One click jump from GitHub to DeepWiki, CodeWiki, Zread, Context7, GitMCP, Codeflow and GitHub1s
// @downloadURL  https://raw.githubusercontent.com/carlosviniciusfs97/github-wiki-gateway/main/dist/github-wiki-gateway.user.js
// @updateURL    https://raw.githubusercontent.com/carlosviniciusfs97/github-wiki-gateway/main/dist/github-wiki-gateway.user.js
// @match        *://github.com/*
// ==/UserScript==

(function() {
	"use strict";
	var code_wiki_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20fill='none'%20viewBox='-20%20-20%20320%20320'%3e%3cpath%20fill='%23007af4'%20d='M119.166%204.013a56.1%2056.1%200%200%201%2041.668%200l113.289%2045.316c7.836%203.135%207.836%2014.228%200%2017.363L206.34%2093.805c-4.694%201.877-4.694%208.521%200%2010.399l67.782%2027.114c7.837%203.134%207.836%2014.227%200%2017.362l-67.781%2027.113c-4.694%201.877-4.694%208.522%200%2010.399l67.781%2027.113c7.837%203.134%207.836%2014.228%200%2017.362l-113.289%2045.317a56.1%2056.1%200%200%201-41.667%200L5.877%20230.667c-7.836-3.134-7.836-14.227%200-17.362l67.78-27.113c4.695-1.877%204.695-8.522%200-10.399L5.878%20148.68c-7.836-3.135-7.836-14.228%200-17.362l67.782-27.114c4.694-1.878%204.694-8.522%200-10.4L5.879%2066.693c-7.837-3.135-7.837-14.228%200-17.363z'/%3e%3cpath%20fill='url(%23a)'%20d='M119.166%204.013a56.1%2056.1%200%200%201%2041.668%200l113.289%2045.316c7.836%203.135%207.836%2014.228%200%2017.363L206.34%2093.805c-4.694%201.877-4.694%208.521%200%2010.399l67.782%2027.114c7.837%203.134%207.836%2014.227%200%2017.362l-67.781%2027.113c-4.694%201.877-4.694%208.522%200%2010.399l67.781%2027.113c7.837%203.134%207.836%2014.228%200%2017.362l-113.289%2045.317a56.1%2056.1%200%200%201-41.667%200L5.877%20230.667c-7.836-3.134-7.836-14.227%200-17.362l67.78-27.113c4.695-1.877%204.695-8.522%200-10.399L5.878%20148.68c-7.836-3.135-7.836-14.228%200-17.362l67.782-27.114c4.694-1.878%204.694-8.522%200-10.4L5.879%2066.693c-7.837-3.135-7.837-14.228%200-17.363z'/%3e%3cpath%20fill='url(%23b)'%20d='M119.166%204.013a56.1%2056.1%200%200%201%2041.668%200l113.289%2045.316c7.836%203.135%207.836%2014.228%200%2017.363L206.34%2093.805c-4.694%201.877-4.694%208.521%200%2010.399l67.782%2027.114c7.837%203.134%207.836%2014.227%200%2017.362l-67.781%2027.113c-4.694%201.877-4.694%208.522%200%2010.399l67.781%2027.113c7.837%203.134%207.836%2014.228%200%2017.362l-113.289%2045.317a56.1%2056.1%200%200%201-41.667%200L5.877%20230.667c-7.836-3.134-7.836-14.227%200-17.362l67.78-27.113c4.695-1.877%204.695-8.522%200-10.399L5.878%20148.68c-7.836-3.135-7.836-14.228%200-17.362l67.782-27.114c4.694-1.878%204.694-8.522%200-10.4L5.879%2066.693c-7.837-3.135-7.837-14.228%200-17.363z'/%3e%3cpath%20fill='url(%23c)'%20d='M119.167%204.012a56.1%2056.1%200%200%201%2041.667%200L274.123%2049.33c7.836%203.134%207.836%2014.226%200%2017.36L206.34%2093.806c-4.694%201.877-4.694%208.521%200%2010.399l67.782%2027.114c7.836%203.134%207.836%2014.228%200%2017.362l-67.781%2027.113c-4.693%201.878-4.693%208.522%200%2010.399l67.781%2027.113c7.836%203.135%207.836%2014.228%200%2017.362l-113.288%2045.317a56.1%2056.1%200%200%201-41.668%200L5.877%20230.667c-7.836-3.134-7.836-14.227%200-17.362l67.78-27.113c4.694-1.877%204.694-8.521%200-10.399L5.877%20148.68c-7.836-3.134-7.836-14.227%200-17.362l67.783-27.114c4.693-1.878%204.693-8.522%200-10.4L5.878%2066.692c-7.836-3.135-7.836-14.227%200-17.361z'/%3e%3cdefs%3e%3clinearGradient%20id='a'%20x1='82.447'%20x2='127.557'%20y1='259.773'%20y2='161.773'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='.206'%20stop-color='%2308b962'/%3e%3cstop%20offset='.987'%20stop-color='%2308b962'%20stop-opacity='0'/%3e%3c/linearGradient%3e%3clinearGradient%20id='b'%20x1='99.558'%20x2='150.891'%20y1='43.553'%20y2='139.996'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23f94543'/%3e%3cstop%20offset='1'%20stop-color='%23f94543'%20stop-opacity='0'/%3e%3c/linearGradient%3e%3cradialGradient%20id='c'%20cx='0'%20cy='0'%20r='1'%20gradientTransform='matrix(438.114%200%200%20438.11%2011.9%20139.972)'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fabc12'/%3e%3cstop%20offset='.423'%20stop-color='%23fabc12'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3c/svg%3e";
	var codeflow_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%3e%3cpath%20fill='%231389FD'%20d='M10.8%2014.4H4.5L15.6%202.25%2013.2%209.6h6.3L8.4%2021.75l2.4-7.35z'/%3e%3c/svg%3e";
	var context7_dark_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%3e%3crect%20width='24'%20height='24'%20rx='3'%20fill='%23b8b8b8'/%3e%3cpath%20d='M6%205H4v14h2V5zm14%200h-2v14h2V5z'%20fill='%23fff'/%3e%3cpath%20d='M8%208l4%204-4%204M16%208l-4%204%204%204'%20stroke='%23fff'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%20fill='none'/%3e%3c/svg%3e";
	var context7_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%3e%3crect%20width='24'%20height='24'%20rx='3'%20fill='%23007a54'/%3e%3cpath%20d='M6%205H4v14h2V5zm14%200h-2v14h2V5z'%20fill='%23fff'/%3e%3cpath%20d='M8%208l4%204-4%204M16%208l-4%204%204%204'%20stroke='%23fff'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%20fill='none'/%3e%3c/svg%3e";
	var deep_wiki_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='110%20110%20460%20500'%3e%3cpath%20style='fill:%2321c19a'%20class=''%20d='M418.73,332.37c9.84-5.68,22.07-5.68,31.91,0l25.49,14.71c.82.48,1.69.8,2.58,1.06.19.06.37.11.55.16.87.21,1.76.34,2.65.35.04,0,.08.02.13.02.1,0,.19-.03.29-.04.83-.02,1.64-.13,2.45-.32.14-.03.28-.05.42-.09.87-.24,1.7-.59,2.5-1.03.08-.04.17-.06.25-.1l50.97-29.43c3.65-2.11,5.9-6.01,5.9-10.22v-58.86c0-4.22-2.25-8.11-5.9-10.22l-50.97-29.43c-3.65-2.11-8.15-2.11-11.81,0l-50.97,29.43c-.08.04-.13.11-.2.16-.78.48-1.51,1.02-2.15,1.66-.1.1-.18.21-.28.31-.57.6-1.08,1.26-1.51,1.97-.07.12-.15.22-.22.34-.44.77-.77,1.6-1.03,2.47-.05.19-.1.37-.14.56-.22.89-.37,1.81-.37,2.76v29.43c0,11.36-6.11,21.95-15.95,27.63-9.84,5.68-22.06,5.68-31.91,0l-25.49-14.71c-.82-.48-1.69-.8-2.57-1.06-.19-.06-.37-.11-.56-.16-.88-.21-1.76-.34-2.65-.34-.13,0-.26.02-.4.02-.84.02-1.66.13-2.47.32-.13.03-.27.05-.4.09-.87.24-1.71.6-2.51,1.04-.08.04-.16.06-.24.1l-50.97,29.43c-3.65,2.11-5.9,6.01-5.9,10.22v58.86c0,4.22,2.25,8.11,5.9,10.22l50.97,29.43c.08.04.17.06.24.1.8.44,1.64.79,2.5,1.03.14.04.28.06.42.09.81.19,1.62.3,2.45.32.1,0,.19.04.29.04.04,0,.08-.02.13-.02.89,0,1.77-.13,2.65-.35.19-.04.37-.1.56-.16.88-.26,1.75-.59,2.58-1.06l25.49-14.71c9.84-5.68,22.06-5.68,31.91,0,9.84,5.68,15.95,16.27,15.95,27.63v29.43c0,.95.15,1.87.37,2.76.05.19.09.37.14.56.25.86.59,1.69,1.03,2.47.07.12.15.22.22.34.43.71.94,1.37,1.51,1.97.1.1.18.21.28.31.65.63,1.37,1.18,2.15,1.66.07.04.13.11.2.16l50.97,29.43c1.83,1.05,3.86,1.58,5.9,1.58s4.08-.53,5.9-1.58l50.97-29.43c3.65-2.11,5.9-6.01,5.9-10.22v-58.86c0-4.22-2.25-8.11-5.9-10.22l-50.97-29.43c-.08-.04-.16-.06-.24-.1-.8-.44-1.64-.8-2.51-1.04-.13-.04-.26-.05-.39-.09-.82-.2-1.65-.31-2.49-.33-.13,0-.25-.02-.38-.02-.89,0-1.78.13-2.66.35-.18.04-.36.1-.54.15-.88.26-1.75.59-2.58,1.07l-25.49,14.72c-9.84,5.68-22.07,5.68-31.9,0-9.84-5.68-15.95-16.27-15.95-27.63s6.11-21.95,15.95-27.63Z'%3e%3c/path%3e%3cpath%20style='fill:%233969ca'%20d='M141.09,317.65l50.97,29.43c1.83,1.05,3.86,1.58,5.9,1.58s4.08-.53,5.9-1.58l50.97-29.43c.08-.04.13-.11.2-.16.78-.48,1.51-1.02,2.15-1.66.1-.1.18-.21.28-.31.57-.6,1.08-1.26,1.51-1.97.07-.12.15-.22.22-.34.44-.77.77-1.6,1.03-2.47.05-.19.1-.37.14-.56.22-.89.37-1.81.37-2.76v-29.43c0-11.36,6.11-21.95,15.96-27.63s22.06-5.68,31.91,0l25.49,14.71c.82.48,1.69.8,2.57,1.06.19.06.37.11.56.16.87.21,1.76.34,2.64.35.04,0,.09.02.13.02.1,0,.19-.04.29-.04.83-.02,1.65-.13,2.45-.32.14-.03.28-.05.41-.09.87-.24,1.71-.6,2.51-1.04.08-.04.16-.06.24-.1l50.97-29.43c3.65-2.11,5.9-6.01,5.9-10.22v-58.86c0-4.22-2.25-8.11-5.9-10.22l-50.97-29.43c-3.65-2.11-8.15-2.11-11.81,0l-50.97,29.43c-.08.04-.13.11-.2.16-.78.48-1.51,1.02-2.15,1.66-.1.1-.18.21-.28.31-.57.6-1.08,1.26-1.51,1.97-.07.12-.15.22-.22.34-.44.77-.77,1.6-1.03,2.47-.05.19-.1.37-.14.56-.22.89-.37,1.81-.37,2.76v29.43c0,11.36-6.11,21.95-15.95,27.63-9.84,5.68-22.07,5.68-31.91,0l-25.49-14.71c-.82-.48-1.69-.8-2.58-1.06-.19-.06-.37-.11-.55-.16-.88-.21-1.76-.34-2.65-.35-.13,0-.26.02-.4.02-.83.02-1.66.13-2.47.32-.13.03-.27.05-.4.09-.87.24-1.71.6-2.51,1.04-.08.04-.16.06-.24.1l-50.97,29.43c-3.65,2.11-5.9,6.01-5.9,10.22v58.86c0,4.22,2.25,8.11,5.9,10.22Z'%3e%3c/path%3e%3cpath%20style='fill:%230294de'%20class=''%20d='M396.88,484.35l-50.97-29.43c-.08-.04-.17-.06-.24-.1-.8-.44-1.64-.79-2.51-1.03-.14-.04-.27-.06-.41-.09-.81-.19-1.64-.3-2.47-.32-.13,0-.26-.02-.39-.02-.89,0-1.78.13-2.66.35-.18.04-.36.1-.54.15-.88.26-1.76.59-2.58,1.07l-25.49,14.72c-9.84,5.68-22.06,5.68-31.9,0-9.84-5.68-15.96-16.27-15.96-27.63v-29.43c0-.95-.15-1.87-.37-2.76-.05-.19-.09-.37-.14-.56-.25-.86-.59-1.69-1.03-2.47-.07-.12-.15-.22-.22-.34-.43-.71-.94-1.37-1.51-1.97-.1-.1-.18-.21-.28-.31-.65-.63-1.37-1.18-2.15-1.66-.07-.04-.13-.11-.2-.16l-50.97-29.43c-3.65-2.11-8.15-2.11-11.81,0l-50.97,29.43c-3.65,2.11-5.9,6.01-5.9,10.22v58.86c0,4.22,2.25,8.11,5.9,10.22l50.97,29.43c.08.04.17.06.25.1.8.44,1.63.79,2.5,1.03.14.04.29.06.43.09.8.19,1.61.3,2.43.32.1,0,.2.04.3.04.04,0,.09-.02.13-.02.88,0,1.77-.13,2.64-.34.19-.04.37-.1.56-.16.88-.26,1.75-.59,2.57-1.06l25.49-14.71c9.84-5.68,22.06-5.68,31.91,0,9.84,5.68,15.95,16.27,15.95,27.63v29.43c0,.95.15,1.87.37,2.76.05.19.09.37.14.56.25.86.59,1.69,1.03,2.47.07.12.15.22.22.34.43.71.94,1.37,1.51,1.97.1.1.18.21.28.31.65.63,1.37,1.18,2.15,1.66.07.04.13.11.2.16l50.97,29.43c1.83,1.05,3.86,1.58,5.9,1.58s4.08-.53,5.9-1.58l50.97-29.43c3.65-2.11,5.9-6.01,5.9-10.22v-58.86c0-4.22-2.25-8.11-5.9-10.22Z'%3e%3c/path%3e%3c/svg%3e";
	var github1s_dark_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%3e%3crect%20x='2.5'%20y='2.5'%20width='19'%20height='19'%20rx='4.5'%20stroke='%23b8b8b8'%20stroke-width='1.8'%20/%3e%3cpath%20d='M7.2%209.5L9.2%207.8v8.4'%20stroke='%23b8b8b8'%20stroke-width='1.9'%20stroke-linecap='round'%20stroke-linejoin='round'%20/%3e%3cpath%20d='M16.5%2011.2c-.3-.7-1-1.1-1.9-1.1-1.1%200-1.9.6-1.9%201.4%200%20.9.7%201.2%201.9%201.5%201.3.3%202.1.7%202.1%201.7%200%201-.9%201.6-2.2%201.6-1%200-1.9-.4-2.2-1.2'%20stroke='%23b8b8b8'%20stroke-width='1.8'%20stroke-linecap='round'%20stroke-linejoin='round'%20/%3e%3c/svg%3e";
	var github1s_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%3e%3crect%20x='2.5'%20y='2.5'%20width='19'%20height='19'%20rx='4.5'%20stroke='%23000'%20stroke-width='1.8'%20/%3e%3cpath%20d='M7.2%209.5L9.2%207.8v8.4'%20stroke='%23000'%20stroke-width='1.9'%20stroke-linecap='round'%20stroke-linejoin='round'%20/%3e%3cpath%20d='M16.5%2011.2c-.3-.7-1-1.1-1.9-1.1-1.1%200-1.9.6-1.9%201.4%200%20.9.7%201.2%201.9%201.5%201.3.3%202.1.7%202.1%201.7%200%201-.9%201.6-2.2%201.6-1%200-1.9-.4-2.2-1.2'%20stroke='%23000'%20stroke-width='1.8'%20stroke-linecap='round'%20stroke-linejoin='round'%20/%3e%3c/svg%3e";
	var gitmcp_dark_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%3e%3cg%20transform='rotate(45%2012%2012)'%3e%3crect%20x='4'%20y='7'%20width='16'%20height='10'%20rx='5'%20stroke='%23b8b8b8'%20stroke-width='1.5'%20fill='none'/%3e%3cpath%20d='M8%207v10M8%2012h4c2%200%203-1%203-2.5S14%207%2012%207H9'%20stroke='%23b8b8b8'%20stroke-width='1.5'%20stroke-linecap='round'%20fill='none'/%3e%3c/g%3e%3c/svg%3e";
	var gitmcp_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%3e%3cg%20transform='rotate(45%2012%2012)'%3e%3crect%20x='4'%20y='7'%20width='16'%20height='10'%20rx='5'%20stroke='%23000'%20stroke-width='1.5'%20fill='none'/%3e%3cpath%20d='M8%207v10M8%2012h4c2%200%203-1%203-2.5S14%207%2012%207H9'%20stroke='%23000'%20stroke-width='1.5'%20stroke-linecap='round'%20fill='none'/%3e%3c/g%3e%3c/svg%3e";
	var zread_dark_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20aria-hidden='true'%20viewBox='0%200%2032%2032'%20version='1.1'%20width='24'%20height='24'%20data-view-component='true'%3e%3cpath%20d='M9.91922%203.2002H4.47922C3.77229%203.2002%203.19922%203.77327%203.19922%204.4802V9.9202C3.19922%2010.6271%203.77229%2011.2002%204.47922%2011.2002H9.91922C10.6261%2011.2002%2011.1992%2010.6271%2011.1992%209.9202V4.4802C11.1992%203.77327%2010.6261%203.2002%209.91922%203.2002Z'%20fill='%23b8b8b8'%3e%3c/path%3e%3cpath%20d='M9.91922%2020.7998H4.47922C3.77229%2020.7998%203.19922%2021.3729%203.19922%2022.0798V27.5198C3.19922%2028.2267%203.77229%2028.7998%204.47922%2028.7998H9.91922C10.6261%2028.7998%2011.1992%2028.2267%2011.1992%2027.5198V22.0798C11.1992%2021.3729%2010.6261%2020.7998%209.91922%2020.7998Z'%20fill='%23b8b8b8'%3e%3c/path%3e%3cpath%20d='M27.5208%203.2002H22.0808C21.3739%203.2002%2020.8008%203.77327%2020.8008%204.4802V9.9202C20.8008%2010.6271%2021.3739%2011.2002%2022.0808%2011.2002H27.5208C28.2277%2011.2002%2028.8008%2010.6271%2028.8008%209.9202V4.4802C28.8008%203.77327%2028.2277%203.2002%2027.5208%203.2002Z'%20fill='%23b8b8b8'%3e%3c/path%3e%3cpath%20d='M8%2024L24%208L8%2024Z'%20fill='%23b8b8b8'%3e%3c/path%3e%3cpath%20d='M8%2024L24%208'%20stroke='%23b8b8b8'%20stroke-width='2'%20stroke-linecap='round'%3e%3c/path%3e%3c/svg%3e";
	var zread_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20aria-hidden='true'%20viewBox='0%200%2032%2032'%20version='1.1'%20width='24'%20height='24'%20data-view-component='true'%3e%3cpath%20d='M9.91922%203.2002H4.47922C3.77229%203.2002%203.19922%203.77327%203.19922%204.4802V9.9202C3.19922%2010.6271%203.77229%2011.2002%204.47922%2011.2002H9.91922C10.6261%2011.2002%2011.1992%2010.6271%2011.1992%209.9202V4.4802C11.1992%203.77327%2010.6261%203.2002%209.91922%203.2002Z'%20fill='%23000000'%3e%3c/path%3e%3cpath%20d='M9.91922%2020.7998H4.47922C3.77229%2020.7998%203.19922%2021.3729%203.19922%2022.0798V27.5198C3.19922%2028.2267%203.77229%2028.7998%204.47922%2028.7998H9.91922C10.6261%2028.7998%2011.1992%2028.2267%2011.1992%2027.5198V22.0798C11.1992%2021.3729%2010.6261%2020.7998%209.91922%2020.7998Z'%20fill='%23000000'%3e%3c/path%3e%3cpath%20d='M27.5208%203.2002H22.0808C21.3739%203.2002%2020.8008%203.77327%2020.8008%204.4802V9.9202C20.8008%2010.6271%2021.3739%2011.2002%2022.0808%2011.2002H27.5208C28.2277%2011.2002%2028.8008%2010.6271%2028.8008%209.9202V4.4802C28.8008%203.77327%2028.2277%203.2002%2027.5208%203.2002Z'%20fill='%23000000'%3e%3c/path%3e%3cpath%20d='M8%2024L24%208L8%2024Z'%20fill='%23000000'%3e%3c/path%3e%3cpath%20d='M8%2024L24%208'%20stroke='%23000000'%20stroke-width='2'%20stroke-linecap='round'%3e%3c/path%3e%3c/svg%3e";
	var JUMPER_CONTAINER_ID = "jumper-buttons-container";
	var JUMPER_STYLE_ID = "github-wiki-gateway-styles";
	var HEADER_ACTIONS_SELECTOR = "ul[data-testid=\"repo-header-actions\"], ul.pagehead-actions";
	var buildDeepWikiUrl = (pathname) => {
		return `https://deepwiki.com${pathname}`;
	};
	var buildCodeWikiUrl = (hostname, pathname) => {
		return `https://codewiki.google/${hostname}${pathname}`;
	};
	var buildZReadUrl = (pathname) => {
		return `https://zread.ai${pathname}`;
	};
	var buildContext7Url = (pathname) => {
		return `https://context7.com${pathname}`;
	};
	var buildGitMcpUrl = (pathname) => {
		return `https://gitmcp.io${pathname}`;
	};
	var buildCodeflowUrl = (hostname, pathname) => {
		return `https://pr.new/${hostname}${pathname}`;
	};
	var buildGitHub1sUrl = (pathname) => {
		return `https://github1s.com${pathname}`;
	};
	var SVG_NS = "http://www.w3.org/2000/svg";
	var CARET_DOWN_PATH = "m4.427 7.427 3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z";
	var listenersBound = false;
	var normalizeRepositoryName = (value) => {
		const parts = value?.trim().split("/").map((part) => part.trim());
		if (!parts || parts.length !== 2 || parts.some((part) => !part)) return null;
		return parts.join("/");
	};
	var getRepositoryName = () => {
		return normalizeRepositoryName(document.querySelector("meta[name=\"octolytics-dimension-repository_nwo\"]")?.getAttribute("content"));
	};
	var isDarkMode = () => {
		const colorMode = document.documentElement.getAttribute("data-color-mode");
		if (colorMode === "dark") return true;
		if (colorMode === "light") return false;
		return getComputedStyle(document.documentElement).colorScheme === "dark" || Boolean(window.matchMedia?.("(prefers-color-scheme: dark)").matches);
	};
	var getZreadIcon = () => isDarkMode() ? zread_dark_default : zread_default;
	var getContext7Icon = () => isDarkMode() ? context7_dark_default : context7_default;
	var getGitMcpIcon = () => isDarkMode() ? gitmcp_dark_default : gitmcp_default;
	var getGitHub1sIcon = () => isDarkMode() ? github1s_dark_default : github1s_default;
	var ensureStyles = () => {
		if (document.getElementById("github-wiki-gateway-styles")) return;
		const style = document.createElement("style");
		style.id = JUMPER_STYLE_ID;
		style.textContent = `
#${JUMPER_CONTAINER_ID} {
  position: relative;
  list-style: none;
}

#${JUMPER_CONTAINER_ID} .gwg-trigger {
  height: 28px;
  padding: 0 10px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  line-height: 20px;
  cursor: pointer;
  white-space: nowrap;
  color: var(--button-default-fgColor-rest, var(--fgColor-default, #1f2328));
  background-color: var(--button-default-bgColor-rest, var(--bgColor-muted, #f6f8fa));
  border: 1px solid var(--button-default-borderColor-rest, var(--borderColor-default, #d1d9e0));
  box-shadow: var(--button-default-shadow-resting, 0 1px 0 rgba(31, 35, 40, 0.04));
}

#${JUMPER_CONTAINER_ID} .gwg-trigger:hover {
  background-color: var(--button-default-bgColor-hover, var(--bgColor-neutral-muted, #eff2f5));
}

#${JUMPER_CONTAINER_ID} .gwg-trigger[aria-expanded="true"] {
  background-color: var(--button-default-bgColor-active, var(--bgColor-neutral-muted, #e6eaef));
}

#${JUMPER_CONTAINER_ID} .gwg-trigger:focus-visible {
  outline: 2px solid var(--focus-outlineColor, #0969da);
  outline-offset: -1px;
}

#${JUMPER_CONTAINER_ID} .gwg-trigger-icon {
  color: var(--fgColor-muted, #59636e);
  flex-shrink: 0;
}

#${JUMPER_CONTAINER_ID} .gwg-menu {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  z-index: 1000;
  width: 300px;
  max-width: calc(100vw - 24px);
  padding: 0;
  overflow: hidden;
  border-radius: 12px;
  background-color: var(--overlay-bgColor, var(--bgColor-default, #ffffff));
  border: 1px solid var(--overlay-borderColor, var(--borderColor-default, #d1d9e0));
  box-shadow: var(--shadow-floating-small, 0 8px 24px rgba(140, 149, 159, 0.2));
}

#${JUMPER_CONTAINER_ID} .gwg-menu[hidden] {
  display: none;
}

#${JUMPER_CONTAINER_ID} .gwg-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px 14px;
  color: var(--fgColor-default, #1f2328);
  text-decoration: none;
}

#${JUMPER_CONTAINER_ID} .gwg-item + .gwg-item {
  border-top: 1px solid var(--borderColor-muted, rgba(209, 217, 224, 0.7));
}

#${JUMPER_CONTAINER_ID} .gwg-item:hover,
#${JUMPER_CONTAINER_ID} .gwg-item:focus-visible {
  background-color: var(--control-transparent-bgColor-hover, rgba(128, 128, 128, 0.12));
  text-decoration: none;
}

#${JUMPER_CONTAINER_ID} .gwg-item-icon {
  width: 16px;
  height: 16px;
  margin-top: 2px;
  flex-shrink: 0;
  display: block;
}

#${JUMPER_CONTAINER_ID} .gwg-item-content {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

#${JUMPER_CONTAINER_ID} .gwg-item-title {
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  color: var(--fgColor-default, #1f2328);
}

#${JUMPER_CONTAINER_ID} .gwg-item-description {
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  color: var(--fgColor-muted, #59636e);
  white-space: normal;
}
`;
		document.head.appendChild(style);
	};
	var createCompassIcon = (size) => {
		const svg = document.createElementNS(SVG_NS, "svg");
		svg.setAttribute("aria-hidden", "true");
		svg.setAttribute("viewBox", "0 0 16 16");
		svg.setAttribute("width", String(size));
		svg.setAttribute("height", String(size));
		svg.classList.add("gwg-trigger-icon");
		const circle = document.createElementNS(SVG_NS, "circle");
		circle.setAttribute("cx", "8");
		circle.setAttribute("cy", "8");
		circle.setAttribute("r", "6.25");
		circle.setAttribute("fill", "none");
		circle.setAttribute("stroke", "currentColor");
		circle.setAttribute("stroke-width", "1.5");
		const polygon = document.createElementNS(SVG_NS, "polygon");
		polygon.setAttribute("points", "10.75,5.25 6.8,6.8 5.25,10.75 9.2,9.2");
		polygon.setAttribute("fill", "currentColor");
		svg.appendChild(circle);
		svg.appendChild(polygon);
		return svg;
	};
	var createCaretIcon = (size) => {
		const svg = document.createElementNS(SVG_NS, "svg");
		svg.setAttribute("aria-hidden", "true");
		svg.setAttribute("viewBox", "0 0 16 16");
		svg.setAttribute("width", String(size));
		svg.setAttribute("height", String(size));
		svg.setAttribute("fill", "currentColor");
		svg.classList.add("gwg-trigger-icon");
		const path = document.createElementNS(SVG_NS, "path");
		path.setAttribute("d", CARET_DOWN_PATH);
		svg.appendChild(path);
		return svg;
	};
	var closeMenu = (container, restoreFocus = false) => {
		if (!container) return false;
		const menu = container.querySelector(".gwg-menu");
		const trigger = container.querySelector(".gwg-trigger");
		if (!menu || menu.hidden) return false;
		menu.hidden = true;
		trigger?.setAttribute("aria-expanded", "false");
		if (restoreFocus) trigger?.focus();
		return true;
	};
	var ensureDropdownListeners = () => {
		if (listenersBound) return;
		document.addEventListener("click", (event) => {
			const container = document.getElementById(JUMPER_CONTAINER_ID);
			if (!container) return;
			if (event.target instanceof Node && container.contains(event.target)) return;
			closeMenu(container);
		});
		document.addEventListener("keydown", (event) => {
			if (event.key !== "Escape") return;
			closeMenu(document.getElementById(JUMPER_CONTAINER_ID), true);
		});
		listenersBound = true;
	};
	var createLink = (url, text, description, iconUrl, onSelect) => {
		const link = document.createElement("a");
		link.href = url;
		link.target = "_blank";
		link.rel = "noopener noreferrer";
		link.setAttribute("role", "menuitem");
		link.classList.add("gwg-item");
		const img = document.createElement("img");
		img.src = iconUrl;
		img.alt = "";
		img.classList.add("gwg-item-icon");
		const content = document.createElement("span");
		content.classList.add("gwg-item-content");
		const title = document.createElement("span");
		title.classList.add("gwg-item-title");
		title.textContent = text;
		const desc = document.createElement("span");
		desc.classList.add("gwg-item-description");
		desc.textContent = description;
		content.appendChild(title);
		content.appendChild(desc);
		link.appendChild(img);
		link.appendChild(content);
		link.addEventListener("click", onSelect);
		return link;
	};
	var addButtons = () => {
		const repositoryName = getRepositoryName();
		const existing = document.getElementById(JUMPER_CONTAINER_ID);
		if (!repositoryName) {
			existing?.remove();
			return;
		}
		const actionsList = document.querySelector(HEADER_ACTIONS_SELECTOR);
		if (!actionsList) return;
		if (existing && existing.dataset.repo === repositoryName && actionsList.contains(existing)) return;
		existing?.remove();
		ensureStyles();
		ensureDropdownListeners();
		const repositoryPath = `/${repositoryName.split("/").map(encodeURIComponent).join("/")}`;
		const { hostname } = new URL(window.location.href);
		const links = [
			{
				text: "DeepWiki",
				description: "AI-generated repository wiki and architecture Q&A.",
				url: buildDeepWikiUrl(repositoryPath),
				iconUrl: deep_wiki_default
			},
			{
				text: "CodeWiki",
				description: "Google's AI-powered documentation and code explorer.",
				url: buildCodeWikiUrl(hostname, repositoryPath),
				iconUrl: code_wiki_default
			},
			{
				text: "Zread",
				description: "Structured AI repository guide and codebase reader.",
				url: buildZReadUrl(repositoryPath),
				iconUrl: getZreadIcon()
			},
			{
				text: "Context7",
				description: "Up-to-date library documentation formatted for LLMs.",
				url: buildContext7Url(repositoryPath),
				iconUrl: getContext7Icon()
			},
			{
				text: "GitMCP",
				description: "Instant remote MCP server for this repository's docs and code.",
				url: buildGitMcpUrl(repositoryPath),
				iconUrl: getGitMcpIcon()
			},
			{
				text: "Codeflow",
				description: "Open this repository in StackBlitz's browser IDE.",
				url: buildCodeflowUrl(hostname, repositoryPath),
				iconUrl: codeflow_default
			},
			{
				text: "GitHub1s",
				description: "Browse repository files in a VS Code web interface.",
				url: buildGitHub1sUrl(repositoryPath),
				iconUrl: getGitHub1sIcon()
			}
		];
		const container = document.createElement("li");
		container.id = JUMPER_CONTAINER_ID;
		container.setAttribute("translate", "no");
		container.classList.add("notranslate");
		container.dataset.repo = repositoryName;
		const trigger = document.createElement("button");
		trigger.type = "button";
		trigger.classList.add("gwg-trigger");
		trigger.setAttribute("aria-haspopup", "menu");
		trigger.setAttribute("aria-expanded", "false");
		trigger.setAttribute("aria-label", "Open Explore menu");
		trigger.title = "GitHub Wiki Gateway";
		const label = document.createElement("span");
		label.textContent = "Explore";
		trigger.appendChild(createCompassIcon(16));
		trigger.appendChild(label);
		trigger.appendChild(createCaretIcon(12));
		const menu = document.createElement("div");
		menu.classList.add("gwg-menu");
		menu.setAttribute("role", "menu");
		menu.hidden = true;
		const handleClose = () => {
			menu.hidden = true;
			trigger.setAttribute("aria-expanded", "false");
		};
		trigger.addEventListener("click", () => {
			const willOpen = menu.hidden;
			menu.hidden = !willOpen;
			trigger.setAttribute("aria-expanded", String(willOpen));
		});
		for (const { text, description, url, iconUrl } of links) menu.appendChild(createLink(url, text, description, iconUrl, handleClose));
		container.appendChild(trigger);
		container.appendChild(menu);
		actionsList.prepend(container);
	};
	var injectTimer;
	var scheduleInjection = (delay = 200) => {
		if (injectTimer) clearTimeout(injectTimer);
		injectTimer = setTimeout(() => {
			injectTimer = void 0;
			addButtons();
		}, delay);
	};
	var observeHeaderActions = () => {
		new MutationObserver(() => {
			const actionsList = document.querySelector(HEADER_ACTIONS_SELECTOR);
			if (!actionsList) return;
			const existing = document.getElementById(JUMPER_CONTAINER_ID);
			if (!existing || !actionsList.contains(existing)) scheduleInjection(0);
		}).observe(document.documentElement, {
			childList: true,
			subtree: true
		});
	};
	var setupNavigationListeners = () => {
		document.addEventListener("turbo:load", () => scheduleInjection());
		document.addEventListener("turbo:render", () => scheduleInjection());
		window.addEventListener("popstate", () => scheduleInjection());
		observeHeaderActions();
	};
	setupNavigationListeners();
	addButtons();
})();
