import{P as ji,N as Ri,a as Xi,D as Li,b as Qt,T as je,I as pr,s as Ii,t as d,L as Vi,i as Ni,c as Yi,d as hr,e as zi,f as Mi,g as qi,h as nt,j as Gi,k as Wi,l as Di,m as C,E as Ui,n as Or,o as Bi,p as Fi,q as Ki}from"./index-Be9CONMT.js";var It={};class Ie{constructor(t,r,i,a,s,n,l,u,c,p=0,h){this.p=t,this.stack=r,this.state=i,this.reducePos=a,this.pos=s,this.score=n,this.buffer=l,this.bufferBase=u,this.curContext=c,this.lookAhead=p,this.parent=h}toString(){return`[${this.stack.filter((t,r)=>r%3==0).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`}static start(t,r,i=0){let a=t.parser.context;return new Ie(t,[],r,i,i,0,[],0,a?new Vt(a,a.start):null,0,null)}get context(){return this.curContext?this.curContext.context:null}pushState(t,r){this.stack.push(this.state,r,this.bufferBase+this.buffer.length),this.state=t}reduce(t){var r;let i=t>>19,a=t&65535,{parser:s}=this.p,n=this.reducePos<this.pos-25&&this.setLookAhead(this.pos),l=s.dynamicPrecedence(a);if(l&&(this.score+=l),i==0){this.pushState(s.getGoto(this.state,a,!0),this.reducePos),a<s.minRepeatTerm&&this.storeNode(a,this.reducePos,this.reducePos,n?8:4,!0),this.reduceContext(a,this.reducePos);return}let u=this.stack.length-(i-1)*3-(t&262144?6:0),c=u?this.stack[u-2]:this.p.ranges[0].from,p=this.reducePos-c;p>=2e3&&!(!((r=this.p.parser.nodeSet.types[a])===null||r===void 0)&&r.isAnonymous)&&(c==this.p.lastBigReductionStart?(this.p.bigReductionCount++,this.p.lastBigReductionSize=p):this.p.lastBigReductionSize<p&&(this.p.bigReductionCount=1,this.p.lastBigReductionStart=c,this.p.lastBigReductionSize=p));let h=u?this.stack[u-1]:0,O=this.bufferBase+this.buffer.length-h;if(a<s.minRepeatTerm||t&131072){let f=s.stateFlag(this.state,1)?this.pos:this.reducePos;this.storeNode(a,c,f,O+4,!0)}if(t&262144)this.state=this.stack[u];else{let f=this.stack[u-3];this.state=s.getGoto(f,a,!0)}for(;this.stack.length>u;)this.stack.pop();this.reduceContext(a,c)}storeNode(t,r,i,a=4,s=!1){if(t==0&&(!this.stack.length||this.stack[this.stack.length-1]<this.buffer.length+this.bufferBase)){let n=this,l=this.buffer.length;if(l==0&&n.parent&&(l=n.bufferBase-n.parent.bufferBase,n=n.parent),l>0&&n.buffer[l-4]==0&&n.buffer[l-1]>-1){if(r==i)return;if(n.buffer[l-2]>=r){n.buffer[l-2]=i;return}}}if(!s||this.pos==i)this.buffer.push(t,r,i,a);else{let n=this.buffer.length;if(n>0&&(this.buffer[n-4]!=0||this.buffer[n-1]<0)){let l=!1;for(let u=n;u>0&&this.buffer[u-2]>i;u-=4)if(this.buffer[u-1]>=0){l=!0;break}if(l)for(;n>0&&this.buffer[n-2]>i;)this.buffer[n]=this.buffer[n-4],this.buffer[n+1]=this.buffer[n-3],this.buffer[n+2]=this.buffer[n-2],this.buffer[n+3]=this.buffer[n-1],n-=4,a>4&&(a-=4)}this.buffer[n]=t,this.buffer[n+1]=r,this.buffer[n+2]=i,this.buffer[n+3]=a}}shift(t,r,i,a){if(t&131072)this.pushState(t&65535,this.pos);else if((t&262144)==0){let s=t,{parser:n}=this.p;this.pos=a;let l=n.stateFlag(s,1);!l&&(a>i||r<=n.maxNode)&&(this.reducePos=a),this.pushState(s,l?i:Math.min(i,this.reducePos)),this.shiftContext(r,i),r<=n.maxNode&&this.buffer.push(r,i,a,4)}else this.pos=a,this.shiftContext(r,i),r<=this.p.parser.maxNode&&this.buffer.push(r,i,a,4)}apply(t,r,i,a){t&65536?this.reduce(t):this.shift(t,r,i,a)}useNode(t,r){let i=this.p.reused.length-1;(i<0||this.p.reused[i]!=t)&&(this.p.reused.push(t),i++);let a=this.pos;this.reducePos=this.pos=a+t.length,this.pushState(r,a),this.buffer.push(i,a,this.reducePos,-1),this.curContext&&this.updateContext(this.curContext.tracker.reuse(this.curContext.context,t,this,this.p.stream.reset(this.pos-t.length)))}split(){let t=this,r=t.buffer.length;for(;r>0&&t.buffer[r-2]>t.reducePos;)r-=4;let i=t.buffer.slice(r),a=t.bufferBase+r;for(;t&&a==t.bufferBase;)t=t.parent;return new Ie(this.p,this.stack.slice(),this.state,this.reducePos,this.pos,this.score,i,a,this.curContext,this.lookAhead,t)}recoverByDelete(t,r){let i=t<=this.p.parser.maxNode;i&&this.storeNode(t,this.pos,r,4),this.storeNode(0,this.pos,r,i?8:4),this.pos=this.reducePos=r,this.score-=190}canShift(t){for(let r=new Hi(this);;){let i=this.p.parser.stateSlot(r.state,4)||this.p.parser.hasAction(r.state,t);if(i==0)return!1;if((i&65536)==0)return!0;r.reduce(i)}}recoverByInsert(t){if(this.stack.length>=300)return[];let r=this.p.parser.nextStates(this.state);if(r.length>8||this.stack.length>=120){let a=[];for(let s=0,n;s<r.length;s+=2)(n=r[s+1])!=this.state&&this.p.parser.hasAction(n,t)&&a.push(r[s],n);if(this.stack.length<120)for(let s=0;a.length<8&&s<r.length;s+=2){let n=r[s+1];a.some((l,u)=>u&1&&l==n)||a.push(r[s],n)}r=a}let i=[];for(let a=0;a<r.length&&i.length<4;a+=2){let s=r[a+1];if(s==this.state)continue;let n=this.split();n.pushState(s,this.pos),n.storeNode(0,n.pos,n.pos,4,!0),n.shiftContext(r[a],this.pos),n.reducePos=this.pos,n.score-=200,i.push(n)}return i}forceReduce(){let{parser:t}=this.p,r=t.stateSlot(this.state,5);if((r&65536)==0)return!1;if(!t.validAction(this.state,r)){let i=r>>19,a=r&65535,s=this.stack.length-i*3;if(s<0||t.getGoto(this.stack[s],a,!1)<0){let n=this.findForcedReduction();if(n==null)return!1;r=n}this.storeNode(0,this.pos,this.pos,4,!0),this.score-=100}return this.reducePos=this.pos,this.reduce(r),!0}findForcedReduction(){let{parser:t}=this.p,r=[],i=(a,s)=>{if(!r.includes(a))return r.push(a),t.allActions(a,n=>{if(!(n&393216))if(n&65536){let l=(n>>19)-s;if(l>1){let u=n&65535,c=this.stack.length-l*3;if(c>=0&&t.getGoto(this.stack[c],u,!1)>=0)return l<<19|65536|u}}else{let l=i(n,s+1);if(l!=null)return l}})};return i(this.state,0)}forceAll(){for(;!this.p.parser.stateFlag(this.state,2);)if(!this.forceReduce()){this.storeNode(0,this.pos,this.pos,4,!0);break}return this}get deadEnd(){if(this.stack.length!=3)return!1;let{parser:t}=this.p;return t.data[t.stateSlot(this.state,1)]==65535&&!t.stateSlot(this.state,4)}restart(){this.storeNode(0,this.pos,this.pos,4,!0),this.state=this.stack[0],this.stack.length=0}sameState(t){if(this.state!=t.state||this.stack.length!=t.stack.length)return!1;for(let r=0;r<this.stack.length;r+=3)if(this.stack[r]!=t.stack[r])return!1;return!0}get parser(){return this.p.parser}dialectEnabled(t){return this.p.parser.dialect.flags[t]}shiftContext(t,r){this.curContext&&this.updateContext(this.curContext.tracker.shift(this.curContext.context,t,this,this.p.stream.reset(r)))}reduceContext(t,r){this.curContext&&this.updateContext(this.curContext.tracker.reduce(this.curContext.context,t,this,this.p.stream.reset(r)))}emitContext(){let t=this.buffer.length-1;(t<0||this.buffer[t]!=-3)&&this.buffer.push(this.curContext.hash,this.pos,this.pos,-3)}emitLookAhead(){let t=this.buffer.length-1;(t<0||this.buffer[t]!=-4)&&this.buffer.push(this.lookAhead,this.pos,this.pos,-4)}updateContext(t){if(t!=this.curContext.context){let r=new Vt(this.curContext.tracker,t);r.hash!=this.curContext.hash&&this.emitContext(),this.curContext=r}}setLookAhead(t){return t<=this.lookAhead?!1:(this.emitLookAhead(),this.lookAhead=t,!0)}close(){this.curContext&&this.curContext.tracker.strict&&this.emitContext(),this.lookAhead>0&&this.emitLookAhead()}}class Vt{constructor(t,r){this.tracker=t,this.context=r,this.hash=t.strict?t.hash(r):0}}class Hi{constructor(t){this.start=t,this.state=t.state,this.stack=t.stack,this.base=this.stack.length}reduce(t){let r=t&65535,i=t>>19;i==0?(this.stack==this.start.stack&&(this.stack=this.stack.slice()),this.stack.push(this.state,0,0),this.base+=3):this.base-=(i-1)*3;let a=this.start.p.parser.getGoto(this.stack[this.base-3],r,!0);this.state=a}}class Ve{constructor(t,r,i){this.stack=t,this.pos=r,this.index=i,this.buffer=t.buffer,this.index==0&&this.maybeNext()}static create(t,r=t.bufferBase+t.buffer.length){return new Ve(t,r,r-t.bufferBase)}maybeNext(){let t=this.stack.parent;t!=null&&(this.index=this.stack.bufferBase-t.bufferBase,this.stack=t,this.buffer=t.buffer)}get id(){return this.buffer[this.index-4]}get start(){return this.buffer[this.index-3]}get end(){return this.buffer[this.index-2]}get size(){return this.buffer[this.index-1]}next(){this.index-=4,this.pos-=4,this.index==0&&this.maybeNext()}fork(){return new Ve(this.stack,this.pos,this.index)}}function we(e,t=Uint16Array){if(typeof e!="string")return e;let r=null;for(let i=0,a=0;i<e.length;){let s=0;for(;;){let n=e.charCodeAt(i++),l=!1;if(n==126){s=65535;break}n>=92&&n--,n>=34&&n--;let u=n-32;if(u>=46&&(u-=46,l=!0),s+=u,l)break;s*=46}r?r[a++]=s:r=new t(s)}return r}class Re{constructor(){this.start=-1,this.value=-1,this.end=-1,this.extended=-1,this.lookAhead=0,this.mask=0,this.context=0}}const Nt=new Re;class Ji{constructor(t,r){this.input=t,this.ranges=r,this.chunk="",this.chunkOff=0,this.chunk2="",this.chunk2Pos=0,this.next=-1,this.token=Nt,this.rangeIndex=0,this.pos=this.chunkPos=r[0].from,this.range=r[0],this.end=r[r.length-1].to,this.readNext()}resolveOffset(t,r){let i=this.range,a=this.rangeIndex,s=this.pos+t;for(;s<i.from;){if(!a)return null;let n=this.ranges[--a];s-=i.from-n.to,i=n}for(;r<0?s>i.to:s>=i.to;){if(a==this.ranges.length-1)return null;let n=this.ranges[++a];s+=n.from-i.to,i=n}return s}clipPos(t){if(t>=this.range.from&&t<this.range.to)return t;for(let r of this.ranges)if(r.to>t)return Math.max(t,r.from);return this.end}peek(t){let r=this.chunkOff+t,i,a;if(r>=0&&r<this.chunk.length)i=this.pos+t,a=this.chunk.charCodeAt(r);else{let s=this.resolveOffset(t,1);if(s==null)return-1;if(i=s,i>=this.chunk2Pos&&i<this.chunk2Pos+this.chunk2.length)a=this.chunk2.charCodeAt(i-this.chunk2Pos);else{let n=this.rangeIndex,l=this.range;for(;l.to<=i;)l=this.ranges[++n];this.chunk2=this.input.chunk(this.chunk2Pos=i),i+this.chunk2.length>l.to&&(this.chunk2=this.chunk2.slice(0,l.to-i)),a=this.chunk2.charCodeAt(0)}}return i>=this.token.lookAhead&&(this.token.lookAhead=i+1),a}acceptToken(t,r=0){let i=r?this.resolveOffset(r,-1):this.pos;if(i==null||i<this.token.start)throw new RangeError("Token end out of bounds");this.token.value=t,this.token.end=i}acceptTokenTo(t,r){this.token.value=t,this.token.end=r}getChunk(){if(this.pos>=this.chunk2Pos&&this.pos<this.chunk2Pos+this.chunk2.length){let{chunk:t,chunkPos:r}=this;this.chunk=this.chunk2,this.chunkPos=this.chunk2Pos,this.chunk2=t,this.chunk2Pos=r,this.chunkOff=this.pos-this.chunkPos}else{this.chunk2=this.chunk,this.chunk2Pos=this.chunkPos;let t=this.input.chunk(this.pos),r=this.pos+t.length;this.chunk=r>this.range.to?t.slice(0,this.range.to-this.pos):t,this.chunkPos=this.pos,this.chunkOff=0}}readNext(){return this.chunkOff>=this.chunk.length&&(this.getChunk(),this.chunkOff==this.chunk.length)?this.next=-1:this.next=this.chunk.charCodeAt(this.chunkOff)}advance(t=1){for(this.chunkOff+=t;this.pos+t>=this.range.to;){if(this.rangeIndex==this.ranges.length-1)return this.setDone();t-=this.range.to-this.pos,this.range=this.ranges[++this.rangeIndex],this.pos=this.range.from}return this.pos+=t,this.pos>=this.token.lookAhead&&(this.token.lookAhead=this.pos+1),this.readNext()}setDone(){return this.pos=this.chunkPos=this.end,this.range=this.ranges[this.rangeIndex=this.ranges.length-1],this.chunk="",this.next=-1}reset(t,r){if(r?(this.token=r,r.start=t,r.lookAhead=t+1,r.value=r.extended=-1):this.token=Nt,this.pos!=t){if(this.pos=t,t==this.end)return this.setDone(),this;for(;t<this.range.from;)this.range=this.ranges[--this.rangeIndex];for(;t>=this.range.to;)this.range=this.ranges[++this.rangeIndex];t>=this.chunkPos&&t<this.chunkPos+this.chunk.length?this.chunkOff=t-this.chunkPos:(this.chunk="",this.chunkOff=0),this.readNext()}return this}read(t,r){if(t>=this.chunkPos&&r<=this.chunkPos+this.chunk.length)return this.chunk.slice(t-this.chunkPos,r-this.chunkPos);if(t>=this.chunk2Pos&&r<=this.chunk2Pos+this.chunk2.length)return this.chunk2.slice(t-this.chunk2Pos,r-this.chunk2Pos);if(t>=this.range.from&&r<=this.range.to)return this.input.read(t,r);let i="";for(let a of this.ranges){if(a.from>=r)break;a.to>t&&(i+=this.input.read(Math.max(a.from,t),Math.min(a.to,r)))}return i}}class ge{constructor(t,r){this.data=t,this.id=r}token(t,r){let{parser:i}=r.p;fr(this.data,t,r,this.id,i.data,i.tokenPrecTable)}}ge.prototype.contextual=ge.prototype.fallback=ge.prototype.extend=!1;class ft{constructor(t,r,i){this.precTable=r,this.elseToken=i,this.data=typeof t=="string"?we(t):t}token(t,r){let i=t.pos,a=0;for(;;){let s=t.next<0,n=t.resolveOffset(1,1);if(fr(this.data,t,r,0,this.data,this.precTable),t.token.value>-1)break;if(this.elseToken==null)return;if(s||a++,n==null)break;t.reset(n,t.token)}a&&(t.reset(i,t.token),t.acceptToken(this.elseToken,a))}}ft.prototype.contextual=ge.prototype.fallback=ge.prototype.extend=!1;class _e{constructor(t,r={}){this.token=t,this.contextual=!!r.contextual,this.fallback=!!r.fallback,this.extend=!!r.extend}}function fr(e,t,r,i,a,s){let n=0,l=1<<i,{dialect:u}=r.p.parser;e:for(;(l&e[n])!=0;){let c=e[n+1];for(let f=n+3;f<c;f+=2)if((e[f+1]&l)>0){let y=e[f];if(u.allows(y)&&(t.token.value==-1||t.token.value==y||ea(y,t.token.value,a,s))){t.acceptToken(y);break}}let p=t.next,h=0,O=e[n+2];if(t.next<0&&O>h&&e[c+O*3-3]==65535){n=e[c+O*3-1];continue e}for(;h<O;){let f=h+O>>1,y=c+f+(f<<1),k=e[y],M=e[y+1]||65536;if(p<k)O=f;else if(p>=M)h=f+1;else{n=e[y+2],t.advance();continue e}}break}}function Yt(e,t,r){for(let i=t,a;(a=e[i])!=65535;i++)if(a==r)return i-t;return-1}function ea(e,t,r,i){let a=Yt(r,i,t);return a<0||Yt(r,i,e)<a}const X=typeof process<"u"&&It&&/\bparse\b/.test(It.LOG);let ot=null;function zt(e,t,r){let i=e.cursor(pr.IncludeAnonymous);for(i.moveTo(t);;)if(!(r<0?i.childBefore(t):i.childAfter(t)))for(;;){if((r<0?i.to<t:i.from>t)&&!i.type.isError)return r<0?Math.max(0,Math.min(i.to-1,t-25)):Math.min(e.length,Math.max(i.from+1,t+25));if(r<0?i.prevSibling():i.nextSibling())break;if(!i.parent())return r<0?0:e.length}}class ta{constructor(t,r){this.fragments=t,this.nodeSet=r,this.i=0,this.fragment=null,this.safeFrom=-1,this.safeTo=-1,this.trees=[],this.start=[],this.index=[],this.nextFragment()}nextFragment(){let t=this.fragment=this.i==this.fragments.length?null:this.fragments[this.i++];if(t){for(this.safeFrom=t.openStart?zt(t.tree,t.from+t.offset,1)-t.offset:t.from,this.safeTo=t.openEnd?zt(t.tree,t.to+t.offset,-1)-t.offset:t.to;this.trees.length;)this.trees.pop(),this.start.pop(),this.index.pop();this.trees.push(t.tree),this.start.push(-t.offset),this.index.push(0),this.nextStart=this.safeFrom}else this.nextStart=1e9}nodeAt(t){if(t<this.nextStart)return null;for(;this.fragment&&this.safeTo<=t;)this.nextFragment();if(!this.fragment)return null;for(;;){let r=this.trees.length-1;if(r<0)return this.nextFragment(),null;let i=this.trees[r],a=this.index[r];if(a==i.children.length){this.trees.pop(),this.start.pop(),this.index.pop();continue}let s=i.children[a],n=this.start[r]+i.positions[a];if(n>t)return this.nextStart=n,null;if(s instanceof je){if(n==t){if(n<this.safeFrom)return null;let l=n+s.length;if(l<=this.safeTo){let u=s.prop(Qt.lookAhead);if(!u||l+u<this.fragment.to)return s}}this.index[r]++,n+s.length>=Math.max(this.safeFrom,t)&&(this.trees.push(s),this.start.push(n),this.index.push(0))}else this.index[r]++,this.nextStart=n+s.length}}}class ra{constructor(t,r){this.stream=r,this.tokens=[],this.mainToken=null,this.actions=[],this.tokens=t.tokenizers.map(i=>new Re)}getActions(t){let r=0,i=null,{parser:a}=t.p,{tokenizers:s}=a,n=a.stateSlot(t.state,3),l=t.curContext?t.curContext.hash:0,u=0;for(let c=0;c<s.length;c++){if((1<<c&n)==0)continue;let p=s[c],h=this.tokens[c];if(!(i&&!p.fallback)&&((p.contextual||h.start!=t.pos||h.mask!=n||h.context!=l)&&(this.updateCachedToken(h,p,t),h.mask=n,h.context=l),h.lookAhead>h.end+25&&(u=Math.max(h.lookAhead,u)),h.value!=0)){let O=r;if(h.extended>-1&&(r=this.addActions(t,h.extended,h.end,r)),r=this.addActions(t,h.value,h.end,r),!p.extend&&(i=h,r>O))break}}for(;this.actions.length>r;)this.actions.pop();return u&&t.setLookAhead(u),!i&&t.pos==this.stream.end&&(i=new Re,i.value=t.p.parser.eofTerm,i.start=i.end=t.pos,r=this.addActions(t,i.value,i.end,r)),this.mainToken=i,this.actions}getMainToken(t){if(this.mainToken)return this.mainToken;let r=new Re,{pos:i,p:a}=t;return r.start=i,r.end=Math.min(i+1,a.stream.end),r.value=i==a.stream.end?a.parser.eofTerm:0,r}updateCachedToken(t,r,i){let a=this.stream.clipPos(i.pos);if(r.token(this.stream.reset(a,t),i),t.value>-1){let{parser:s}=i.p;for(let n=0;n<s.specialized.length;n++)if(s.specialized[n]==t.value){let l=s.specializers[n](this.stream.read(t.start,t.end),i);if(l>=0&&i.p.parser.dialect.allows(l>>1)){(l&1)==0?t.value=l>>1:t.extended=l>>1;break}}}else t.value=0,t.end=this.stream.clipPos(a+1)}putAction(t,r,i,a){for(let s=0;s<a;s+=3)if(this.actions[s]==t)return a;return this.actions[a++]=t,this.actions[a++]=r,this.actions[a++]=i,a}addActions(t,r,i,a){let{state:s}=t,{parser:n}=t.p,{data:l}=n;for(let u=0;u<2;u++)for(let c=n.stateSlot(s,u?2:1);;c+=3){if(l[c]==65535)if(l[c+1]==1)c=J(l,c+2);else{a==0&&l[c+1]==2&&(a=this.putAction(J(l,c+2),r,i,a));break}l[c]==r&&(a=this.putAction(J(l,c+1),r,i,a))}return a}}class ia{constructor(t,r,i,a){this.parser=t,this.input=r,this.ranges=a,this.recovering=0,this.nextStackID=9812,this.minStackPos=0,this.reused=[],this.stoppedAt=null,this.lastBigReductionStart=-1,this.lastBigReductionSize=0,this.bigReductionCount=0,this.stream=new Ji(r,a),this.tokens=new ra(t,this.stream),this.topTerm=t.top[1];let{from:s}=a[0];this.stacks=[Ie.start(this,t.top[0],s)],this.fragments=i.length&&this.stream.end-s>t.bufferLength*4?new ta(i,t.nodeSet):null}get parsedPos(){return this.minStackPos}advance(){let t=this.stacks,r=this.minStackPos,i=this.stacks=[],a,s;if(this.bigReductionCount>300&&t.length==1){let[n]=t;for(;n.forceReduce()&&n.stack.length&&n.stack[n.stack.length-2]>=this.lastBigReductionStart;);this.bigReductionCount=this.lastBigReductionSize=0}for(let n=0;n<t.length;n++){let l=t[n];for(;;){if(this.tokens.mainToken=null,l.pos>r)i.push(l);else{if(this.advanceStack(l,i,t))continue;{a||(a=[],s=[]),a.push(l);let u=this.tokens.getMainToken(l);s.push(u.value,u.end)}}break}}if(!i.length){let n=a&&na(a);if(n)return X&&console.log("Finish with "+this.stackID(n)),this.stackToTree(n);if(this.parser.strict)throw X&&a&&console.log("Stuck with token "+(this.tokens.mainToken?this.parser.getName(this.tokens.mainToken.value):"none")),new SyntaxError("No parse at "+r);this.recovering||(this.recovering=5)}if(this.recovering&&a){let n=this.stoppedAt!=null&&a[0].pos>this.stoppedAt?a[0]:this.runRecovery(a,s,i);if(n)return X&&console.log("Force-finish "+this.stackID(n)),this.stackToTree(n.forceAll())}if(this.recovering){let n=this.recovering==1?1:this.recovering*3;if(i.length>n)for(i.sort((l,u)=>u.score-l.score);i.length>n;)i.pop();i.some(l=>l.reducePos>r)&&this.recovering--}else if(i.length>1){e:for(let n=0;n<i.length-1;n++){let l=i[n];for(let u=n+1;u<i.length;u++){let c=i[u];if(l.sameState(c)||l.buffer.length>500&&c.buffer.length>500)if((l.score-c.score||l.buffer.length-c.buffer.length)>0)i.splice(u--,1);else{i.splice(n--,1);continue e}}}i.length>12&&(i.sort((n,l)=>l.score-n.score),i.splice(12,i.length-12))}this.minStackPos=i[0].pos;for(let n=1;n<i.length;n++)i[n].pos<this.minStackPos&&(this.minStackPos=i[n].pos);return null}stopAt(t){if(this.stoppedAt!=null&&this.stoppedAt<t)throw new RangeError("Can't move stoppedAt forward");this.stoppedAt=t}advanceStack(t,r,i){let a=t.pos,{parser:s}=this,n=X?this.stackID(t)+" -> ":"";if(this.stoppedAt!=null&&a>this.stoppedAt)return t.forceReduce()?t:null;if(this.fragments){let c=t.curContext&&t.curContext.tracker.strict,p=c?t.curContext.hash:0;for(let h=this.fragments.nodeAt(a);h;){let O=this.parser.nodeSet.types[h.type.id]==h.type?s.getGoto(t.state,h.type.id):-1;if(O>-1&&h.length&&(!c||(h.prop(Qt.contextHash)||0)==p))return t.useNode(h,O),X&&console.log(n+this.stackID(t)+` (via reuse of ${s.getName(h.type.id)})`),!0;if(!(h instanceof je)||h.children.length==0||h.positions[0]>0)break;let f=h.children[0];if(f instanceof je&&h.positions[0]==0)h=f;else break}}let l=s.stateSlot(t.state,4);if(l>0)return t.reduce(l),X&&console.log(n+this.stackID(t)+` (via always-reduce ${s.getName(l&65535)})`),!0;if(t.stack.length>=8400)for(;t.stack.length>6e3&&t.forceReduce(););let u=this.tokens.getActions(t);for(let c=0;c<u.length;){let p=u[c++],h=u[c++],O=u[c++],f=c==u.length||!i,y=f?t:t.split(),k=this.tokens.mainToken;if(y.apply(p,h,k?k.start:y.pos,O),X&&console.log(n+this.stackID(y)+` (via ${(p&65536)==0?"shift":`reduce of ${s.getName(p&65535)}`} for ${s.getName(h)} @ ${a}${y==t?"":", split"})`),f)return!0;y.pos>a?r.push(y):i.push(y)}return!1}advanceFully(t,r){let i=t.pos;for(;;){if(!this.advanceStack(t,null,null))return!1;if(t.pos>i)return Mt(t,r),!0}}runRecovery(t,r,i){let a=null,s=!1;for(let n=0;n<t.length;n++){let l=t[n],u=r[n<<1],c=r[(n<<1)+1],p=X?this.stackID(l)+" -> ":"";if(l.deadEnd&&(s||(s=!0,l.restart(),X&&console.log(p+this.stackID(l)+" (restarted)"),this.advanceFully(l,i))))continue;let h=l.split(),O=p;for(let f=0;f<10&&h.forceReduce()&&(X&&console.log(O+this.stackID(h)+" (via force-reduce)"),!this.advanceFully(h,i));f++)X&&(O=this.stackID(h)+" -> ");for(let f of l.recoverByInsert(u))X&&console.log(p+this.stackID(f)+" (via recover-insert)"),this.advanceFully(f,i);this.stream.end>l.pos?(c==l.pos&&(c++,u=0),l.recoverByDelete(u,c),X&&console.log(p+this.stackID(l)+` (via recover-delete ${this.parser.getName(u)})`),Mt(l,i)):(!a||a.score<h.score)&&(a=h)}return a}stackToTree(t){return t.close(),je.build({buffer:Ve.create(t),nodeSet:this.parser.nodeSet,topID:this.topTerm,maxBufferLength:this.parser.bufferLength,reused:this.reused,start:this.ranges[0].from,length:t.pos-this.ranges[0].from,minRepeatType:this.parser.minRepeatTerm})}stackID(t){let r=(ot||(ot=new WeakMap)).get(t);return r||ot.set(t,r=String.fromCodePoint(this.nextStackID++)),r+t}}function Mt(e,t){for(let r=0;r<t.length;r++){let i=t[r];if(i.pos==e.pos&&i.sameState(e)){t[r].score<e.score&&(t[r]=e);return}}t.push(e)}class aa{constructor(t,r,i){this.source=t,this.flags=r,this.disabled=i}allows(t){return!this.disabled||this.disabled[t]==0}}const lt=e=>e;class sa{constructor(t){this.start=t.start,this.shift=t.shift||lt,this.reduce=t.reduce||lt,this.reuse=t.reuse||lt,this.hash=t.hash||(()=>0),this.strict=t.strict!==!1}}class Ne extends ji{constructor(t){if(super(),this.wrappers=[],t.version!=14)throw new RangeError(`Parser version (${t.version}) doesn't match runtime version (14)`);let r=t.nodeNames.split(" ");this.minRepeatTerm=r.length;for(let l=0;l<t.repeatNodeCount;l++)r.push("");let i=Object.keys(t.topRules).map(l=>t.topRules[l][1]),a=[];for(let l=0;l<r.length;l++)a.push([]);function s(l,u,c){a[l].push([u,u.deserialize(String(c))])}if(t.nodeProps)for(let l of t.nodeProps){let u=l[0];typeof u=="string"&&(u=Qt[u]);for(let c=1;c<l.length;){let p=l[c++];if(p>=0)s(p,u,l[c++]);else{let h=l[c+-p];for(let O=-p;O>0;O--)s(l[c++],u,h);c++}}}this.nodeSet=new Ri(r.map((l,u)=>Xi.define({name:u>=this.minRepeatTerm?void 0:l,id:u,props:a[u],top:i.indexOf(u)>-1,error:u==0,skipped:t.skippedNodes&&t.skippedNodes.indexOf(u)>-1}))),t.propSources&&(this.nodeSet=this.nodeSet.extend(...t.propSources)),this.strict=!1,this.bufferLength=Li;let n=we(t.tokenData);this.context=t.context,this.specializerSpecs=t.specialized||[],this.specialized=new Uint16Array(this.specializerSpecs.length);for(let l=0;l<this.specializerSpecs.length;l++)this.specialized[l]=this.specializerSpecs[l].term;this.specializers=this.specializerSpecs.map(qt),this.states=we(t.states,Uint32Array),this.data=we(t.stateData),this.goto=we(t.goto),this.maxTerm=t.maxTerm,this.tokenizers=t.tokenizers.map(l=>typeof l=="number"?new ge(n,l):l),this.topRules=t.topRules,this.dialects=t.dialects||{},this.dynamicPrecedences=t.dynamicPrecedences||null,this.tokenPrecTable=t.tokenPrec,this.termNames=t.termNames||null,this.maxNode=this.nodeSet.types.length-1,this.dialect=this.parseDialect(),this.top=this.topRules[Object.keys(this.topRules)[0]]}createParse(t,r,i){let a=new ia(this,t,r,i);for(let s of this.wrappers)a=s(a,t,r,i);return a}getGoto(t,r,i=!1){let a=this.goto;if(r>=a[0])return-1;for(let s=a[r+1];;){let n=a[s++],l=n&1,u=a[s++];if(l&&i)return u;for(let c=s+(n>>1);s<c;s++)if(a[s]==t)return u;if(l)return-1}}hasAction(t,r){let i=this.data;for(let a=0;a<2;a++)for(let s=this.stateSlot(t,a?2:1),n;;s+=3){if((n=i[s])==65535)if(i[s+1]==1)n=i[s=J(i,s+2)];else{if(i[s+1]==2)return J(i,s+2);break}if(n==r||n==0)return J(i,s+1)}return 0}stateSlot(t,r){return this.states[t*6+r]}stateFlag(t,r){return(this.stateSlot(t,0)&r)>0}validAction(t,r){return!!this.allActions(t,i=>i==r?!0:null)}allActions(t,r){let i=this.stateSlot(t,4),a=i?r(i):void 0;for(let s=this.stateSlot(t,1);a==null;s+=3){if(this.data[s]==65535)if(this.data[s+1]==1)s=J(this.data,s+2);else break;a=r(J(this.data,s+1))}return a}nextStates(t){let r=[];for(let i=this.stateSlot(t,1);;i+=3){if(this.data[i]==65535)if(this.data[i+1]==1)i=J(this.data,i+2);else break;if((this.data[i+2]&1)==0){let a=this.data[i+1];r.some((s,n)=>n&1&&s==a)||r.push(this.data[i],a)}}return r}configure(t){let r=Object.assign(Object.create(Ne.prototype),this);if(t.props&&(r.nodeSet=this.nodeSet.extend(...t.props)),t.top){let i=this.topRules[t.top];if(!i)throw new RangeError(`Invalid top rule name ${t.top}`);r.top=i}return t.tokenizers&&(r.tokenizers=this.tokenizers.map(i=>{let a=t.tokenizers.find(s=>s.from==i);return a?a.to:i})),t.specializers&&(r.specializers=this.specializers.slice(),r.specializerSpecs=this.specializerSpecs.map((i,a)=>{let s=t.specializers.find(l=>l.from==i.external);if(!s)return i;let n=Object.assign(Object.assign({},i),{external:s.to});return r.specializers[a]=qt(n),n})),t.contextTracker&&(r.context=t.contextTracker),t.dialect&&(r.dialect=this.parseDialect(t.dialect)),t.strict!=null&&(r.strict=t.strict),t.wrap&&(r.wrappers=r.wrappers.concat(t.wrap)),t.bufferLength!=null&&(r.bufferLength=t.bufferLength),r}hasWrappers(){return this.wrappers.length>0}getName(t){return this.termNames?this.termNames[t]:String(t<=this.maxNode&&this.nodeSet.types[t].name||t)}get eofTerm(){return this.maxNode+1}get topNode(){return this.nodeSet.types[this.top[1]]}dynamicPrecedence(t){let r=this.dynamicPrecedences;return r==null?0:r[t]||0}parseDialect(t){let r=Object.keys(this.dialects),i=r.map(()=>!1);if(t)for(let s of t.split(" ")){let n=r.indexOf(s);n>=0&&(i[n]=!0)}let a=null;for(let s=0;s<r.length;s++)if(!i[s])for(let n=this.dialects[r[s]],l;(l=this.data[n++])!=65535;)(a||(a=new Uint8Array(this.maxTerm+1)))[l]=1;return new aa(t,i,a)}static deserialize(t){return new Ne(t)}}function J(e,t){return e[t]|e[t+1]<<16}function na(e){let t=null;for(let r of e){let i=r.p.stoppedAt;(r.pos==r.p.stream.end||i!=null&&r.pos>i)&&r.p.parser.stateFlag(r.state,2)&&(!t||t.score<r.score)&&(t=r)}return t}function qt(e){if(e.external){let t=e.extend?1:0;return(r,i)=>e.external(r,i)<<1|t}return e.get}const oa=316,la=317,Gt=1,ua=2,ca=3,pa=4,ha=318,Oa=320,fa=321,da=5,ma=6,ga=0,dt=[9,10,11,12,13,32,133,160,5760,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8232,8233,8239,8287,12288],dr=125,ya=59,mt=47,va=42,ba=43,xa=45,Sa=60,ka=44,Qa=63,wa=46,Pa=91,$a=new sa({start:!1,shift(e,t){return t==da||t==ma||t==Oa?e:t==fa},strict:!1}),_a=new _e((e,t)=>{let{next:r}=e;(r==dr||r==-1||t.context)&&e.acceptToken(ha)},{contextual:!0,fallback:!0}),Ta=new _e((e,t)=>{let{next:r}=e,i;dt.indexOf(r)>-1||r==mt&&((i=e.peek(1))==mt||i==va)||r!=dr&&r!=ya&&r!=-1&&!t.context&&e.acceptToken(oa)},{contextual:!0}),Za=new _e((e,t)=>{e.next==Pa&&!t.context&&e.acceptToken(la)},{contextual:!0}),Ea=new _e((e,t)=>{let{next:r}=e;if(r==ba||r==xa){if(e.advance(),r==e.next){e.advance();let i=!t.context&&t.canShift(Gt);e.acceptToken(i?Gt:ua)}}else r==Qa&&e.peek(1)==wa&&(e.advance(),e.advance(),(e.next<48||e.next>57)&&e.acceptToken(ca))},{contextual:!0});function ut(e,t){return e>=65&&e<=90||e>=97&&e<=122||e==95||e>=192||!t&&e>=48&&e<=57}const Aa=new _e((e,t)=>{if(e.next!=Sa||!t.dialectEnabled(ga)||(e.advance(),e.next==mt))return;let r=0;for(;dt.indexOf(e.next)>-1;)e.advance(),r++;if(ut(e.next,!0)){for(e.advance(),r++;ut(e.next,!1);)e.advance(),r++;for(;dt.indexOf(e.next)>-1;)e.advance(),r++;if(e.next==ka)return;for(let i=0;;i++){if(i==7){if(!ut(e.next,!0))return;break}if(e.next!="extends".charCodeAt(i))break;e.advance(),r++}}e.acceptToken(pa,-r)}),Ca=Ii({"get set async static":d.modifier,"for while do if else switch try catch finally return throw break continue default case defer":d.controlKeyword,"in of await yield void typeof delete instanceof as satisfies":d.operatorKeyword,"let var const using function class extends":d.definitionKeyword,"import export from":d.moduleKeyword,"with debugger new":d.keyword,TemplateString:d.special(d.string),super:d.atom,BooleanLiteral:d.bool,this:d.self,null:d.null,Star:d.modifier,VariableName:d.variableName,"CallExpression/VariableName TaggedTemplateExpression/VariableName":d.function(d.variableName),VariableDefinition:d.definition(d.variableName),Label:d.labelName,PropertyName:d.propertyName,PrivatePropertyName:d.special(d.propertyName),"CallExpression/MemberExpression/PropertyName":d.function(d.propertyName),"FunctionDeclaration/VariableDefinition":d.function(d.definition(d.variableName)),"ClassDeclaration/VariableDefinition":d.definition(d.className),"NewExpression/VariableName":d.className,PropertyDefinition:d.definition(d.propertyName),PrivatePropertyDefinition:d.definition(d.special(d.propertyName)),UpdateOp:d.updateOperator,"LineComment Hashbang":d.lineComment,BlockComment:d.blockComment,Number:d.number,String:d.string,Escape:d.escape,ArithOp:d.arithmeticOperator,LogicOp:d.logicOperator,BitOp:d.bitwiseOperator,CompareOp:d.compareOperator,RegExp:d.regexp,Equals:d.definitionOperator,Arrow:d.function(d.punctuation),": Spread":d.punctuation,"( )":d.paren,"[ ]":d.squareBracket,"{ }":d.brace,"InterpolationStart InterpolationEnd":d.special(d.brace),".":d.derefOperator,", ;":d.separator,"@":d.meta,TypeName:d.typeName,TypeDefinition:d.definition(d.typeName),"type enum interface implements namespace module declare":d.definitionKeyword,"abstract global Privacy readonly override":d.modifier,"is keyof unique infer asserts":d.operatorKeyword,JSXAttributeValue:d.attributeValue,JSXText:d.content,"JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag":d.angleBracket,"JSXIdentifier JSXNameSpacedName":d.tagName,"JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName":d.attributeName,"JSXBuiltin/JSXIdentifier":d.standard(d.tagName)}),ja={__proto__:null,export:20,as:25,from:33,default:36,async:41,function:42,in:52,out:55,const:56,extends:60,this:64,true:72,false:72,null:84,void:88,typeof:92,super:108,new:142,delete:154,yield:163,await:167,class:172,public:235,private:235,protected:235,readonly:237,instanceof:256,satisfies:259,import:292,keyof:349,unique:353,infer:359,asserts:395,is:397,abstract:417,implements:419,type:421,let:424,var:426,using:429,interface:435,enum:439,namespace:445,module:447,declare:451,global:455,defer:471,for:476,of:485,while:488,with:492,do:496,if:500,else:502,switch:506,case:512,try:518,catch:522,finally:526,return:530,throw:534,break:538,continue:542,debugger:546},Ra={__proto__:null,async:129,get:131,set:133,declare:195,public:197,private:197,protected:197,static:199,abstract:201,override:203,readonly:209,accessor:211,new:401},Xa={__proto__:null,"<":193},La=Ne.deserialize({version:14,states:"$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",stateData:"()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",goto:"$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",nodeNames:"⚠ ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",maxTerm:380,context:$a,nodeProps:[["isolate",-8,5,6,14,37,39,51,53,55,""],["group",-26,9,17,19,68,207,211,215,216,218,221,224,234,237,243,245,247,249,252,258,264,266,268,270,272,274,275,"Statement",-34,13,14,32,35,36,42,51,54,55,57,62,70,72,76,80,82,84,85,110,111,120,121,136,139,141,142,143,144,145,147,148,167,169,171,"Expression",-23,31,33,37,41,43,45,173,175,177,178,180,181,182,184,185,186,188,189,190,201,203,205,206,"Type",-3,88,103,109,"ClassItem"],["openedBy",23,"<",38,"InterpolationStart",56,"[",60,"{",73,"(",160,"JSXStartCloseTag"],["closedBy",-2,24,168,">",40,"InterpolationEnd",50,"]",61,"}",74,")",165,"JSXEndTag"]],propSources:[Ca],skippedNodes:[0,5,6,278],repeatNodeCount:37,tokenData:"$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",tokenizers:[Ta,Za,Ea,Aa,2,3,4,5,6,7,8,9,10,11,12,13,14,_a,new ft("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~",141,340),new ft("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~",25,323)],topRules:{Script:[0,7],SingleExpression:[1,276],SingleClassItem:[2,277]},dialects:{jsx:0,ts:15175},dynamicPrecedences:{80:1,82:1,94:1,169:1,199:1},specialized:[{term:327,get:e=>ja[e]||-1},{term:343,get:e=>Ra[e]||-1},{term:95,get:e=>Xa[e]||-1}],tokenPrec:15201}),mr=[C("function ${name}(${params}) {\n	${}\n}",{label:"function",detail:"definition",type:"keyword"}),C("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n	${}\n}",{label:"for",detail:"loop",type:"keyword"}),C("for (let ${name} of ${collection}) {\n	${}\n}",{label:"for",detail:"of loop",type:"keyword"}),C("do {\n	${}\n} while (${})",{label:"do",detail:"loop",type:"keyword"}),C("while (${}) {\n	${}\n}",{label:"while",detail:"loop",type:"keyword"}),C(`try {
	\${}
} catch (\${error}) {
	\${}
}`,{label:"try",detail:"/ catch block",type:"keyword"}),C("if (${}) {\n	${}\n}",{label:"if",detail:"block",type:"keyword"}),C(`if (\${}) {
	\${}
} else {
	\${}
}`,{label:"if",detail:"/ else block",type:"keyword"}),C(`class \${name} {
	constructor(\${params}) {
		\${}
	}
}`,{label:"class",detail:"definition",type:"keyword"}),C('import {${names}} from "${module}"\n${}',{label:"import",detail:"named",type:"keyword"}),C('import ${name} from "${module}"\n${}',{label:"import",detail:"default",type:"keyword"})],Ia=mr.concat([C("interface ${name} {\n	${}\n}",{label:"interface",detail:"definition",type:"keyword"}),C("type ${name} = ${type}",{label:"type",detail:"definition",type:"keyword"}),C("enum ${name} {\n	${}\n}",{label:"enum",detail:"definition",type:"keyword"})]),Wt=new Ki,gr=new Set(["Script","Block","FunctionExpression","FunctionDeclaration","ArrowFunction","MethodDeclaration","ForStatement"]);function ke(e){return(t,r)=>{let i=t.node.getChild("VariableDefinition");return i&&r(i,e),!0}}const Va=["FunctionDeclaration"],Na={FunctionDeclaration:ke("function"),ClassDeclaration:ke("class"),ClassExpression:()=>!0,EnumDeclaration:ke("constant"),TypeAliasDeclaration:ke("type"),NamespaceDeclaration:ke("namespace"),VariableDefinition(e,t){e.matchContext(Va)||t(e,"variable")},TypeDefinition(e,t){t(e,"type")},__proto__:null};function yr(e,t){let r=Wt.get(t);if(r)return r;let i=[],a=!0;function s(n,l){let u=e.sliceString(n.from,n.to);i.push({label:u,type:l})}return t.cursor(pr.IncludeAnonymous).iterate(n=>{if(a)a=!1;else if(n.name){let l=Na[n.name];if(l&&l(n,s)||gr.has(n.name))return!1}else if(n.to-n.from>8192){for(let l of yr(e,n.node))i.push(l);return!1}}),Wt.set(t,i),i}const Dt=/^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,vr=["TemplateString","String","RegExp","LineComment","BlockComment","VariableDefinition","TypeDefinition","Label","PropertyDefinition","PropertyName","PrivatePropertyDefinition","PrivatePropertyName","JSXText","JSXAttributeValue","JSXOpenTag","JSXCloseTag","JSXSelfClosingTag",".","?."];function Ya(e){let t=Or(e.state).resolveInner(e.pos,-1);if(vr.indexOf(t.name)>-1)return null;let r=t.name=="VariableName"||t.to-t.from<20&&Dt.test(e.state.sliceDoc(t.from,t.to));if(!r&&!e.explicit)return null;let i=[];for(let a=t;a;a=a.parent)gr.has(a.name)&&(i=i.concat(yr(e.state.doc,a)));return{options:i,from:r?t.from:e.pos,validFor:Dt}}const ce=zi.define({name:"javascript",parser:La.configure({props:[Mi.add({IfStatement:nt({except:/^\s*({|else\b)/}),TryStatement:nt({except:/^\s*({|catch\b|finally\b)/}),LabeledStatement:qi,SwitchBody:e=>{let t=e.textAfter,r=/^\s*\}/.test(t),i=/^\s*(case|default)\b/.test(t);return e.baseIndent+(r?0:i?1:2)*e.unit},Block:Gi({closing:"}"}),ArrowFunction:e=>e.baseIndent+e.unit,"TemplateString BlockComment":()=>null,"Statement Property":nt({except:/^\s*{/}),JSXElement(e){let t=/^\s*<\//.test(e.textAfter);return e.lineIndent(e.node.from)+(t?0:e.unit)},JSXEscape(e){let t=/\s*\}/.test(e.textAfter);return e.lineIndent(e.node.from)+(t?0:e.unit)},"JSXOpenTag JSXSelfClosingTag"(e){return e.column(e.node.from)+e.unit}}),Wi.add({"Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType":Di,BlockComment(e){return{from:e.from+2,to:e.to-2}},JSXElement(e){let t=e.firstChild;if(!t||t.name=="JSXSelfClosingTag")return null;let r=e.lastChild;return{from:t.to,to:r.type.isError?e.to:r.from}},"JSXSelfClosingTag JSXOpenTag"(e){var t;let r=(t=e.firstChild)===null||t===void 0?void 0:t.nextSibling,i=e.lastChild;return!r||r.type.isError?null:{from:r.to,to:i.type.isError?e.to:i.from}}})]}),languageData:{closeBrackets:{brackets:["(","[","{","'",'"',"`"]},commentTokens:{line:"//",block:{open:"/*",close:"*/"}},indentOnInput:/^\s*(?:case |default:|\{|\}|<\/)$/,wordChars:"$"}}),br={test:e=>/^JSX/.test(e.name),facet:Fi({commentTokens:{block:{open:"{/*",close:"*/}"}}})},za=ce.configure({dialect:"ts"},"typescript"),Ma=ce.configure({dialect:"jsx",props:[hr.add(e=>e.isTop?[br]:void 0)]}),qa=ce.configure({dialect:"jsx ts",props:[hr.add(e=>e.isTop?[br]:void 0)]},"typescript");let xr=e=>({label:e,type:"keyword"});const Sr="break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(xr),Ga=Sr.concat(["declare","implements","private","protected","public"].map(xr));function Wa(e={}){let t=e.jsx?e.typescript?qa:Ma:e.typescript?za:ce,r=e.typescript?Ia.concat(Ga):mr.concat(Sr);return new Vi(t,[ce.data.of({autocomplete:Ni(vr,Yi(r))}),ce.data.of({autocomplete:Ya}),e.jsx?Ba:[]])}function Da(e){for(;;){if(e.name=="JSXOpenTag"||e.name=="JSXSelfClosingTag"||e.name=="JSXFragmentTag")return e;if(e.name=="JSXEscape"||!e.parent)return null;e=e.parent}}function Ut(e,t,r=e.length){for(let i=t?.firstChild;i;i=i.nextSibling)if(i.name=="JSXIdentifier"||i.name=="JSXBuiltin"||i.name=="JSXNamespacedName"||i.name=="JSXMemberExpression")return e.sliceString(i.from,Math.min(i.to,r));return""}const Ua=typeof navigator=="object"&&/Android\b/.test(navigator.userAgent),Ba=Ui.inputHandler.of((e,t,r,i,a)=>{if((Ua?e.composing:e.compositionStarted)||e.state.readOnly||t!=r||i!=">"&&i!="/"||!ce.isActiveAt(e.state,t,-1))return!1;let s=a(),{state:n}=s,l=n.changeByRange(u=>{var c;let{head:p}=u,h=Or(n).resolveInner(p-1,-1),O;if(h.name=="JSXStartTag"&&(h=h.parent),!(n.doc.sliceString(p-1,p)!=i||h.name=="JSXAttributeValue"&&h.to>p)){if(i==">"&&h.name=="JSXFragmentTag")return{range:u,changes:{from:p,insert:"</>"}};if(i=="/"&&h.name=="JSXStartCloseTag"){let f=h.parent,y=f.parent;if(y&&f.from==p-2&&((O=Ut(n.doc,y.firstChild,p))||((c=y.firstChild)===null||c===void 0?void 0:c.name)=="JSXFragmentTag")){let k=`${O}>`;return{range:Bi.cursor(p+k.length,-1),changes:{from:p,insert:k}}}}else if(i==">"){let f=Da(h);if(f&&f.name=="JSXOpenTag"&&!/^\/?>|^<\//.test(n.doc.sliceString(p,p+2))&&(O=Ut(n.doc,f,p)))return{range:u,changes:{from:p,insert:`</${O}>`}}}}return{range:u}});return l.changes.empty?!1:(e.dispatch([s,n.update(l,{userEvent:"input.complete",scrollIntoView:!0})]),!0)});var Fa=[509,0,227,0,150,4,294,9,1368,2,2,1,6,3,41,2,5,0,166,1,574,3,9,9,7,9,32,4,318,1,78,5,71,10,50,3,123,2,54,14,32,10,3,1,11,3,46,10,8,0,46,9,7,2,37,13,2,9,6,1,45,0,13,2,49,13,9,3,2,11,83,11,7,0,3,0,158,11,6,9,7,3,56,1,2,6,3,1,3,2,10,0,11,1,3,6,4,4,68,8,2,0,3,0,2,3,2,4,2,0,15,1,83,17,10,9,5,0,82,19,13,9,214,6,3,8,28,1,83,16,16,9,82,12,9,9,7,19,58,14,5,9,243,14,166,9,71,5,2,1,3,3,2,0,2,1,13,9,120,6,3,6,4,0,29,9,41,6,2,3,9,0,10,10,47,15,199,7,137,9,54,7,2,7,17,9,57,21,2,13,123,5,4,0,2,1,2,6,2,0,9,9,49,4,2,1,2,4,9,9,55,9,266,3,10,1,2,0,49,6,4,4,14,10,5350,0,7,14,11465,27,2343,9,87,9,39,4,60,6,26,9,535,9,470,0,2,54,8,3,82,0,12,1,19628,1,4178,9,519,45,3,22,543,4,4,5,9,7,3,6,31,3,149,2,1418,49,513,54,5,49,9,0,15,0,23,4,2,14,1361,6,2,16,3,6,2,1,2,4,101,0,161,6,10,9,357,0,62,13,499,13,245,1,2,9,233,0,3,0,8,1,6,0,475,6,110,6,6,9,4759,9,787719,239],kr=[0,11,2,25,2,18,2,1,2,14,3,13,35,122,70,52,268,28,4,48,48,31,14,29,6,37,11,29,3,35,5,7,2,4,43,157,19,35,5,35,5,39,9,51,13,10,2,14,2,6,2,1,2,10,2,14,2,6,2,1,4,51,13,310,10,21,11,7,25,5,2,41,2,8,70,5,3,0,2,43,2,1,4,0,3,22,11,22,10,30,66,18,2,1,11,21,11,25,7,25,39,55,7,1,65,0,16,3,2,2,2,28,43,28,4,28,36,7,2,27,28,53,11,21,11,18,14,17,111,72,56,50,14,50,14,35,39,27,10,22,251,41,7,1,17,5,57,28,11,0,9,21,43,17,47,20,28,22,13,52,58,1,3,0,14,44,33,24,27,35,30,0,3,0,9,34,4,0,13,47,15,3,22,0,2,0,36,17,2,24,20,1,64,6,2,0,2,3,2,14,2,9,8,46,39,7,3,1,3,21,2,6,2,1,2,4,4,0,19,0,13,4,31,9,2,0,3,0,2,37,2,0,26,0,2,0,45,52,19,3,21,2,31,47,21,1,2,0,185,46,42,3,37,47,21,0,60,42,14,0,72,26,38,6,186,43,117,63,32,7,3,0,3,7,2,1,2,23,16,0,2,0,95,7,3,38,17,0,2,0,29,0,11,39,8,0,22,0,12,45,20,0,19,72,200,32,32,8,2,36,18,0,50,29,113,6,2,1,2,37,22,0,26,5,2,1,2,31,15,0,24,43,261,18,16,0,2,12,2,33,125,0,80,921,103,110,18,195,2637,96,16,1071,18,5,26,3994,6,582,6842,29,1763,568,8,30,18,78,18,29,19,47,17,3,32,20,6,18,433,44,212,63,33,24,3,24,45,74,6,0,67,12,65,1,2,0,15,4,10,7381,42,31,98,114,8702,3,2,6,2,1,2,290,16,0,30,2,3,0,15,3,9,395,2309,106,6,12,4,8,8,9,5991,84,2,70,2,1,3,0,3,1,3,3,2,11,2,0,2,6,2,64,2,3,3,7,2,6,2,27,2,3,2,4,2,0,4,6,2,339,3,24,2,24,2,30,2,24,2,30,2,24,2,30,2,24,2,30,2,24,2,7,1845,30,7,5,262,61,147,44,11,6,17,0,322,29,19,43,485,27,229,29,3,0,208,30,2,2,2,1,2,6,3,4,10,1,225,6,2,3,2,1,2,14,2,196,60,67,8,0,1205,3,2,26,2,1,2,0,3,0,2,9,2,3,2,0,2,0,7,0,5,0,2,0,2,0,2,2,2,1,2,0,3,0,2,0,2,0,2,0,2,0,2,1,2,0,3,3,2,6,2,3,2,3,2,0,2,9,2,16,6,2,2,4,2,16,4421,42719,33,4381,3,5773,3,7472,16,621,2467,541,1507,4938,6,8489],Ka="‌‍·̀-ͯ·҃-֑҇-ׇֽֿׁׂׅׄؐ-ًؚ-٩ٰۖ-ۜ۟-۪ۤۧۨ-ۭ۰-۹ܑܰ-݊ަ-ް߀-߉߫-߽߳ࠖ-࠙ࠛ-ࠣࠥ-ࠧࠩ-࡙࠭-࡛ࢗ-࢟࣊-ࣣ࣡-ःऺ-़ा-ॏ॑-ॗॢॣ०-९ঁ-ঃ়া-ৄেৈো-্ৗৢৣ০-৯৾ਁ-ਃ਼ਾ-ੂੇੈੋ-੍ੑ੦-ੱੵઁ-ઃ઼ા-ૅે-ૉો-્ૢૣ૦-૯ૺ-૿ଁ-ଃ଼ା-ୄେୈୋ-୍୕-ୗୢୣ୦-୯ஂா-ூெ-ைொ-்ௗ௦-௯ఀ-ఄ఼ా-ౄె-ైొ-్ౕౖౢౣ౦-౯ಁ-ಃ಼ಾ-ೄೆ-ೈೊ-್ೕೖೢೣ೦-೯ೳഀ-ഃ഻഼ാ-ൄെ-ൈൊ-്ൗൢൣ൦-൯ඁ-ඃ්ා-ුූෘ-ෟ෦-෯ෲෳัิ-ฺ็-๎๐-๙ັິ-ຼ່-໎໐-໙༘༙༠-༩༹༵༷༾༿ཱ-྄྆྇ྍ-ྗྙ-ྼ࿆ါ-ှ၀-၉ၖ-ၙၞ-ၠၢ-ၤၧ-ၭၱ-ၴႂ-ႍႏ-ႝ፝-፟፩-፱ᜒ-᜕ᜲ-᜴ᝒᝓᝲᝳ឴-៓៝០-៩᠋-᠍᠏-᠙ᢩᤠ-ᤫᤰ-᤻᥆-᥏᧐-᧚ᨗ-ᨛᩕ-ᩞ᩠-᩿᩼-᪉᪐-᪙᪰-᪽ᪿ-᫝᫠-᫫ᬀ-ᬄ᬴-᭄᭐-᭙᭫-᭳ᮀ-ᮂᮡ-ᮭ᮰-᮹᯦-᯳ᰤ-᰷᱀-᱉᱐-᱙᳐-᳔᳒-᳨᳭᳴᳷-᳹᷀-᷿‌‍‿⁀⁔⃐-⃥⃜⃡-⃰⳯-⵿⳱ⷠ-〪ⷿ-゙゚〯・꘠-꘩꙯ꙴ-꙽ꚞꚟ꛰꛱ꠂ꠆ꠋꠣ-ꠧ꠬ꢀꢁꢴ-ꣅ꣐-꣙꣠-꣱ꣿ-꤉ꤦ-꤭ꥇ-꥓ꦀ-ꦃ꦳-꧀꧐-꧙ꧥ꧰-꧹ꨩ-ꨶꩃꩌꩍ꩐-꩙ꩻ-ꩽꪰꪲ-ꪴꪷꪸꪾ꪿꫁ꫫ-ꫯꫵ꫶ꯣ-ꯪ꯬꯭꯰-꯹ﬞ︀-️︠-︯︳︴﹍-﹏０-９＿･",Qr="ªµºÀ-ÖØ-öø-ˁˆ-ˑˠ-ˤˬˮͰ-ʹͶͷͺ-ͽͿΆΈ-ΊΌΎ-ΡΣ-ϵϷ-ҁҊ-ԯԱ-Ֆՙՠ-ֈא-תׯ-ײؠ-يٮٯٱ-ۓەۥۦۮۯۺ-ۼۿܐܒ-ܯݍ-ޥޱߊ-ߪߴߵߺࠀ-ࠕࠚࠤࠨࡀ-ࡘࡠ-ࡪࡰ-ࢇࢉ-࢏ࢠ-ࣉऄ-हऽॐक़-ॡॱ-ঀঅ-ঌএঐও-নপ-রলশ-হঽৎড়ঢ়য়-ৡৰৱৼਅ-ਊਏਐਓ-ਨਪ-ਰਲਲ਼ਵਸ਼ਸਹਖ਼-ੜਫ਼ੲ-ੴઅ-ઍએ-ઑઓ-નપ-રલળવ-હઽૐૠૡૹଅ-ଌଏଐଓ-ନପ-ରଲଳଵ-ହଽଡ଼ଢ଼ୟ-ୡୱஃஅ-ஊஎ-ஐஒ-கஙசஜஞடணதந-பம-ஹௐఅ-ఌఎ-ఐఒ-నప-హఽౘ-ౚ౜ౝౠౡಀಅ-ಌಎ-ಐಒ-ನಪ-ಳವ-ಹಽ೜-ೞೠೡೱೲഄ-ഌഎ-ഐഒ-ഺഽൎൔ-ൖൟ-ൡൺ-ൿඅ-ඖක-නඳ-රලව-ෆก-ะาำเ-ๆກຂຄຆ-ຊຌ-ຣລວ-ະາຳຽເ-ໄໆໜ-ໟༀཀ-ཇཉ-ཬྈ-ྌက-ဪဿၐ-ၕၚ-ၝၡၥၦၮ-ၰၵ-ႁႎႠ-ჅჇჍა-ჺჼ-ቈቊ-ቍቐ-ቖቘቚ-ቝበ-ኈኊ-ኍነ-ኰኲ-ኵኸ-ኾዀዂ-ዅወ-ዖዘ-ጐጒ-ጕጘ-ፚᎀ-ᎏᎠ-Ᏽᏸ-ᏽᐁ-ᙬᙯ-ᙿᚁ-ᚚᚠ-ᛪᛮ-ᛸᜀ-ᜑᜟ-ᜱᝀ-ᝑᝠ-ᝬᝮ-ᝰក-ឳៗៜᠠ-ᡸᢀ-ᢨᢪᢰ-ᣵᤀ-ᤞᥐ-ᥭᥰ-ᥴᦀ-ᦫᦰ-ᧉᨀ-ᨖᨠ-ᩔᪧᬅ-ᬳᭅ-ᭌᮃ-ᮠᮮᮯᮺ-ᯥᰀ-ᰣᱍ-ᱏᱚ-ᱽᲀ-ᲊᲐ-ᲺᲽ-Ჿᳩ-ᳬᳮ-ᳳᳵᳶᳺᴀ-ᶿḀ-ἕἘ-Ἕἠ-ὅὈ-Ὅὐ-ὗὙὛὝὟ-ώᾀ-ᾴᾶ-ᾼιῂ-ῄῆ-ῌῐ-ΐῖ-Ίῠ-Ῥῲ-ῴῶ-ῼⁱⁿₐ-ₜℂℇℊ-ℓℕ℘-ℝℤΩℨK-ℹℼ-ℿⅅ-ⅉⅎⅠ-ↈⰀ-ⳤⳫ-ⳮⳲⳳⴀ-ⴥⴧⴭⴰ-ⵧⵯⶀ-ⶖⶠ-ⶦⶨ-ⶮⶰ-ⶶⶸ-ⶾⷀ-ⷆⷈ-ⷎⷐ-ⷖⷘ-ⷞ々-〇〡-〩〱-〵〸-〼ぁ-ゖ゛-ゟァ-ヺー-ヿㄅ-ㄯㄱ-ㆎㆠ-ㆿㇰ-ㇿ㐀-䶿一-ꒌꓐ-ꓽꔀ-ꘌꘐ-ꘟꘪꘫꙀ-ꙮꙿ-ꚝꚠ-ꛯꜗ-ꜟꜢ-ꞈꞋ-Ƛ꟱-ꠁꠃ-ꠅꠇ-ꠊꠌ-ꠢꡀ-ꡳꢂ-ꢳꣲ-ꣷꣻꣽꣾꤊ-ꤥꤰ-ꥆꥠ-ꥼꦄ-ꦲꧏꧠ-ꧤꧦ-ꧯꧺ-ꧾꨀ-ꨨꩀ-ꩂꩄ-ꩋꩠ-ꩶꩺꩾ-ꪯꪱꪵꪶꪹ-ꪽꫀꫂꫛ-ꫝꫠ-ꫪꫲ-ꫴꬁ-ꬆꬉ-ꬎꬑ-ꬖꬠ-ꬦꬨ-ꬮꬰ-ꭚꭜ-ꭩꭰ-ꯢ가-힣ힰ-ퟆퟋ-ퟻ豈-舘並-龎ﬀ-ﬆﬓ-ﬗיִײַ-ﬨשׁ-זּטּ-לּמּנּסּףּפּצּ-ﮱﯓ-ﴽﵐ-ﶏﶒ-ﷇﷰ-ﷻﹰ-ﹴﹶ-ﻼＡ-Ｚａ-ｚｦ-ﾾￂ-ￇￊ-ￏￒ-ￗￚ-ￜ",ct={3:"abstract boolean byte char class double enum export extends final float goto implements import int interface long native package private protected public short static super synchronized throws transient volatile",5:"class enum extends super const export import",6:"enum",strict:"implements interface let package private protected public static yield",strictBind:"eval arguments"},pt="break case catch continue debugger default do else finally for function if return switch throw try var while with null true false instanceof typeof void delete new in this",Ha={5:pt,"5module":pt+" export import",6:pt+" const class extends export import super"},wr=/^in(stanceof)?$/,Ja=new RegExp("["+Qr+"]"),es=new RegExp("["+Qr+Ka+"]");function gt(e,t){for(var r=65536,i=0;i<t.length;i+=2){if(r+=t[i],r>e)return!1;if(r+=t[i+1],r>=e)return!0}return!1}function U(e,t){return e<65?e===36:e<91?!0:e<97?e===95:e<123?!0:e<=65535?e>=170&&Ja.test(String.fromCharCode(e)):t===!1?!1:gt(e,kr)}function le(e,t){return e<48?e===36:e<58?!0:e<65?!1:e<91?!0:e<97?e===95:e<123?!0:e<=65535?e>=170&&es.test(String.fromCharCode(e)):t===!1?!1:gt(e,kr)||gt(e,Fa)}var S=function(t,r){r===void 0&&(r={}),this.label=t,this.keyword=r.keyword,this.beforeExpr=!!r.beforeExpr,this.startsExpr=!!r.startsExpr,this.isLoop=!!r.isLoop,this.isAssign=!!r.isAssign,this.prefix=!!r.prefix,this.postfix=!!r.postfix,this.binop=r.binop||null,this.updateContext=null};function L(e,t){return new S(e,{beforeExpr:!0,binop:t})}var I={beforeExpr:!0},A={startsExpr:!0},wt={};function x(e,t){return t===void 0&&(t={}),t.keyword=e,wt[e]=new S(e,t)}var o={num:new S("num",A),regexp:new S("regexp",A),string:new S("string",A),name:new S("name",A),privateId:new S("privateId",A),eof:new S("eof"),bracketL:new S("[",{beforeExpr:!0,startsExpr:!0}),bracketR:new S("]"),braceL:new S("{",{beforeExpr:!0,startsExpr:!0}),braceR:new S("}"),parenL:new S("(",{beforeExpr:!0,startsExpr:!0}),parenR:new S(")"),comma:new S(",",I),semi:new S(";",I),colon:new S(":",I),dot:new S("."),question:new S("?",I),questionDot:new S("?."),arrow:new S("=>",I),template:new S("template"),invalidTemplate:new S("invalidTemplate"),ellipsis:new S("...",I),backQuote:new S("`",A),dollarBraceL:new S("${",{beforeExpr:!0,startsExpr:!0}),eq:new S("=",{beforeExpr:!0,isAssign:!0}),assign:new S("_=",{beforeExpr:!0,isAssign:!0}),incDec:new S("++/--",{prefix:!0,postfix:!0,startsExpr:!0}),prefix:new S("!/~",{beforeExpr:!0,prefix:!0,startsExpr:!0}),logicalOR:L("||",1),logicalAND:L("&&",2),bitwiseOR:L("|",3),bitwiseXOR:L("^",4),bitwiseAND:L("&",5),equality:L("==/!=/===/!==",6),relational:L("</>/<=/>=",7),bitShift:L("<</>>/>>>",8),plusMin:new S("+/-",{beforeExpr:!0,binop:9,prefix:!0,startsExpr:!0}),modulo:L("%",10),star:L("*",10),slash:L("/",10),starstar:new S("**",{beforeExpr:!0}),coalesce:L("??",1),_break:x("break"),_case:x("case",I),_catch:x("catch"),_continue:x("continue"),_debugger:x("debugger"),_default:x("default",I),_do:x("do",{isLoop:!0,beforeExpr:!0}),_else:x("else",I),_finally:x("finally"),_for:x("for",{isLoop:!0}),_function:x("function",A),_if:x("if"),_return:x("return",I),_switch:x("switch"),_throw:x("throw",I),_try:x("try"),_var:x("var"),_const:x("const"),_while:x("while",{isLoop:!0}),_with:x("with"),_new:x("new",{beforeExpr:!0,startsExpr:!0}),_this:x("this",A),_super:x("super",A),_class:x("class",A),_extends:x("extends",I),_export:x("export"),_import:x("import",A),_null:x("null",A),_true:x("true",A),_false:x("false",A),_in:x("in",{beforeExpr:!0,binop:7}),_instanceof:x("instanceof",{beforeExpr:!0,binop:7}),_typeof:x("typeof",{beforeExpr:!0,prefix:!0,startsExpr:!0}),_void:x("void",{beforeExpr:!0,prefix:!0,startsExpr:!0}),_delete:x("delete",{beforeExpr:!0,prefix:!0,startsExpr:!0})},R=/\r\n?|\n|\u2028|\u2029/,ts=new RegExp(R.source,"g");function ye(e){return e===10||e===13||e===8232||e===8233}function Pr(e,t,r){r===void 0&&(r=e.length);for(var i=t;i<r;i++){var a=e.charCodeAt(i);if(ye(a))return i<r-1&&a===13&&e.charCodeAt(i+1)===10?i+2:i+1}return-1}var $r=/[\u1680\u2000-\u200a\u202f\u205f\u3000\ufeff]/,T=/(?:\s|\/\/.*|\/\*[^]*?\*\/)*/g,_r=Object.prototype,rs=_r.hasOwnProperty,is=_r.toString,ve=Object.hasOwn||(function(e,t){return rs.call(e,t)}),Bt=Array.isArray||(function(e){return is.call(e)==="[object Array]"}),Ft=Object.create(null);function se(e){return Ft[e]||(Ft[e]=new RegExp("^(?:"+e.replace(/ /g,"|")+")$"))}function te(e){return e<=65535?String.fromCharCode(e):(e-=65536,String.fromCharCode((e>>10)+55296,(e&1023)+56320))}var as=/(?:[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/,$e=function(t,r){this.line=t,this.column=r};$e.prototype.offset=function(t){return new $e(this.line,this.column+t)};var Be=function(t,r,i){this.start=r,this.end=i,t.sourceFile!==null&&(this.source=t.sourceFile)};function Tr(e,t){for(var r=1,i=0;;){var a=Pr(e,i,t);if(a<0)return new $e(r,t-i);++r,i=a}}var yt={ecmaVersion:null,sourceType:"script",onInsertedSemicolon:null,onTrailingComma:null,allowReserved:null,allowReturnOutsideFunction:!1,allowImportExportEverywhere:!1,allowAwaitOutsideFunction:null,allowSuperOutsideMethod:null,allowHashBang:!1,checkPrivateFields:!0,locations:!1,onToken:null,onComment:null,ranges:!1,program:null,sourceFile:null,directSourceFile:null,preserveParens:!1},Kt=!1;function ss(e){var t={};for(var r in yt)t[r]=e&&ve(e,r)?e[r]:yt[r];if(t.ecmaVersion==="latest"?t.ecmaVersion=1e8:t.ecmaVersion==null?(!Kt&&typeof console=="object"&&console.warn&&(Kt=!0,console.warn(`Since Acorn 8.0.0, options.ecmaVersion is required.
Defaulting to 2020, but this will stop working in the future.`)),t.ecmaVersion=11):t.ecmaVersion>=2015&&(t.ecmaVersion-=2009),t.allowReserved==null&&(t.allowReserved=t.ecmaVersion<5),(!e||e.allowHashBang==null)&&(t.allowHashBang=t.ecmaVersion>=14),Bt(t.onToken)){var i=t.onToken;t.onToken=function(a){return i.push(a)}}if(Bt(t.onComment)&&(t.onComment=ns(t,t.onComment)),t.sourceType==="commonjs"&&t.allowAwaitOutsideFunction)throw new Error("Cannot use allowAwaitOutsideFunction with sourceType: commonjs");return t}function ns(e,t){return function(r,i,a,s,n,l){var u={type:r?"Block":"Line",value:i,start:a,end:s};e.locations&&(u.loc=new Be(this,n,l)),e.ranges&&(u.range=[a,s]),t.push(u)}}var he=1,Oe=2,Pt=4,Zr=8,$t=16,Er=32,Fe=64,Ar=128,fe=256,Te=512,Cr=1024,Ke=he|Oe|fe;function _t(e,t){return Oe|(e?Pt:0)|(t?Zr:0)}var Ye=0,Tt=1,ie=2,jr=3,Rr=4,Xr=5,$=function(t,r,i){this.options=t=ss(t),this.sourceFile=t.sourceFile,this.keywords=se(Ha[t.ecmaVersion>=6?6:t.sourceType==="module"?"5module":5]);var a="";t.allowReserved!==!0&&(a=ct[t.ecmaVersion>=6?6:t.ecmaVersion===5?5:3],t.sourceType==="module"&&(a+=" await")),this.reservedWords=se(a);var s=(a?a+" ":"")+ct.strict;this.reservedWordsStrict=se(s),this.reservedWordsStrictBind=se(s+" "+ct.strictBind),this.input=String(r),this.containsEsc=!1,i?(this.pos=i,this.lineStart=this.input.lastIndexOf(`
`,i-1)+1,this.curLine=this.input.slice(0,this.lineStart).split(R).length):(this.pos=this.lineStart=0,this.curLine=1),this.type=o.eof,this.value=null,this.start=this.end=this.pos,this.startLoc=this.endLoc=this.curPosition(),this.lastTokEndLoc=this.lastTokStartLoc=null,this.lastTokStart=this.lastTokEnd=this.pos,this.context=this.initialContext(),this.exprAllowed=!0,this.inModule=t.sourceType==="module",this.strict=this.inModule||this.strictDirective(this.pos),this.potentialArrowAt=-1,this.potentialArrowInForAwait=!1,this.yieldPos=this.awaitPos=this.awaitIdentPos=0,this.labels=[],this.undefinedExports=Object.create(null),this.pos===0&&t.allowHashBang&&this.input.slice(0,2)==="#!"&&this.skipLineComment(2),this.scopeStack=[],this.enterScope(this.options.sourceType==="commonjs"?Oe:he),this.regexpState=null,this.privateNameStack=[]},Y={inFunction:{configurable:!0},inGenerator:{configurable:!0},inAsync:{configurable:!0},canAwait:{configurable:!0},allowReturn:{configurable:!0},allowSuper:{configurable:!0},allowDirectSuper:{configurable:!0},treatFunctionsAsVar:{configurable:!0},allowNewDotTarget:{configurable:!0},allowUsing:{configurable:!0},inClassStaticBlock:{configurable:!0}};$.prototype.parse=function(){var t=this.options.program||this.startNode();return this.nextToken(),this.parseTopLevel(t)};Y.inFunction.get=function(){return(this.currentVarScope().flags&Oe)>0};Y.inGenerator.get=function(){return(this.currentVarScope().flags&Zr)>0};Y.inAsync.get=function(){return(this.currentVarScope().flags&Pt)>0};Y.canAwait.get=function(){for(var e=this.scopeStack.length-1;e>=0;e--){var t=this.scopeStack[e],r=t.flags;if(r&(fe|Te))return!1;if(r&Oe)return(r&Pt)>0}return this.inModule&&this.options.ecmaVersion>=13||this.options.allowAwaitOutsideFunction};Y.allowReturn.get=function(){return!!(this.inFunction||this.options.allowReturnOutsideFunction&&this.currentVarScope().flags&he)};Y.allowSuper.get=function(){var e=this.currentThisScope(),t=e.flags;return(t&Fe)>0||this.options.allowSuperOutsideMethod};Y.allowDirectSuper.get=function(){return(this.currentThisScope().flags&Ar)>0};Y.treatFunctionsAsVar.get=function(){return this.treatFunctionsAsVarInScope(this.currentScope())};Y.allowNewDotTarget.get=function(){for(var e=this.scopeStack.length-1;e>=0;e--){var t=this.scopeStack[e],r=t.flags;if(r&(fe|Te)||r&Oe&&!(r&$t))return!0}return!1};Y.allowUsing.get=function(){var e=this.currentScope(),t=e.flags;return!(t&Cr||!this.inModule&&t&he)};Y.inClassStaticBlock.get=function(){return(this.currentVarScope().flags&fe)>0};$.extend=function(){for(var t=[],r=arguments.length;r--;)t[r]=arguments[r];for(var i=this,a=0;a<t.length;a++)i=t[a](i);return i};$.parse=function(t,r){return new this(r,t).parse()};$.parseExpressionAt=function(t,r,i){var a=new this(i,t,r);return a.nextToken(),a.parseExpression()};$.tokenizer=function(t,r){return new this(r,t)};Object.defineProperties($.prototype,Y);var E=$.prototype,os=/^(?:'((?:\\[^]|[^'\\])*?)'|"((?:\\[^]|[^"\\])*?)")/;E.strictDirective=function(e){if(this.options.ecmaVersion<5)return!1;for(;;){T.lastIndex=e,e+=T.exec(this.input)[0].length;var t=os.exec(this.input.slice(e));if(!t)return!1;if((t[1]||t[2])==="use strict"){T.lastIndex=e+t[0].length;var r=T.exec(this.input),i=r.index+r[0].length,a=this.input.charAt(i);return a===";"||a==="}"||R.test(r[0])&&!(/[(`.[+\-/*%<>=,?^&]/.test(a)||a==="!"&&this.input.charAt(i+1)==="=")}e+=t[0].length,T.lastIndex=e,e+=T.exec(this.input)[0].length,this.input[e]===";"&&e++}};E.eat=function(e){return this.type===e?(this.next(),!0):!1};E.isContextual=function(e){return this.type===o.name&&this.value===e&&!this.containsEsc};E.eatContextual=function(e){return this.isContextual(e)?(this.next(),!0):!1};E.expectContextual=function(e){this.eatContextual(e)||this.unexpected()};E.canInsertSemicolon=function(){return this.type===o.eof||this.type===o.braceR||R.test(this.input.slice(this.lastTokEnd,this.start))};E.insertSemicolon=function(){if(this.canInsertSemicolon())return this.options.onInsertedSemicolon&&this.options.onInsertedSemicolon(this.lastTokEnd,this.lastTokEndLoc),!0};E.semicolon=function(){!this.eat(o.semi)&&!this.insertSemicolon()&&this.unexpected()};E.afterTrailingComma=function(e,t){if(this.type===e)return this.options.onTrailingComma&&this.options.onTrailingComma(this.lastTokStart,this.lastTokStartLoc),t||this.next(),!0};E.expect=function(e){this.eat(e)||this.unexpected()};E.unexpected=function(e){this.raise(e??this.start,"Unexpected token")};var He=function(){this.shorthandAssign=this.trailingComma=this.parenthesizedAssign=this.parenthesizedBind=this.doubleProto=-1};E.checkPatternErrors=function(e,t){if(e){e.trailingComma>-1&&this.raiseRecoverable(e.trailingComma,"Comma is not permitted after the rest element");var r=t?e.parenthesizedAssign:e.parenthesizedBind;r>-1&&this.raiseRecoverable(r,t?"Assigning to rvalue":"Parenthesized pattern")}};E.checkExpressionErrors=function(e,t){if(!e)return!1;var r=e.shorthandAssign,i=e.doubleProto;if(!t)return r>=0||i>=0;r>=0&&this.raise(r,"Shorthand property assignments are valid only in destructuring patterns"),i>=0&&this.raiseRecoverable(i,"Redefinition of __proto__ property")};E.checkYieldAwaitInDefaultParams=function(){this.yieldPos&&(!this.awaitPos||this.yieldPos<this.awaitPos)&&this.raise(this.yieldPos,"Yield expression cannot be a default value"),this.awaitPos&&this.raise(this.awaitPos,"Await expression cannot be a default value")};E.isSimpleAssignTarget=function(e){return e.type==="ParenthesizedExpression"?this.isSimpleAssignTarget(e.expression):e.type==="Identifier"||e.type==="MemberExpression"};var g=$.prototype;g.parseTopLevel=function(e){var t=Object.create(null);for(e.body||(e.body=[]);this.type!==o.eof;){var r=this.parseStatement(null,!0,t);e.body.push(r)}if(this.inModule)for(var i=0,a=Object.keys(this.undefinedExports);i<a.length;i+=1){var s=a[i];this.raiseRecoverable(this.undefinedExports[s].start,"Export '"+s+"' is not defined")}return this.adaptDirectivePrologue(e.body),this.next(),e.sourceType=this.options.sourceType==="commonjs"?"script":this.options.sourceType,this.finishNode(e,"Program")};var Zt={kind:"loop"},ls={kind:"switch"};g.isLet=function(e){if(this.options.ecmaVersion<6||!this.isContextual("let"))return!1;T.lastIndex=this.pos;var t=T.exec(this.input),r=this.pos+t[0].length,i=this.fullCharCodeAt(r);if(i===91||i===92)return!0;if(e)return!1;if(i===123)return!0;if(U(i)){var a=r;do r+=i<=65535?1:2;while(le(i=this.fullCharCodeAt(r)));if(i===92)return!0;var s=this.input.slice(a,r);if(!wr.test(s))return!0}return!1};g.isAsyncFunction=function(){if(this.options.ecmaVersion<8||!this.isContextual("async"))return!1;T.lastIndex=this.pos;var e=T.exec(this.input),t=this.pos+e[0].length,r;return!R.test(this.input.slice(this.pos,t))&&this.input.slice(t,t+8)==="function"&&(t+8===this.input.length||!(le(r=this.fullCharCodeAt(t+8))||r===92))};g.isUsingKeyword=function(e,t){if(this.options.ecmaVersion<17||!this.isContextual(e?"await":"using"))return!1;T.lastIndex=this.pos;var r=T.exec(this.input),i=this.pos+r[0].length;if(R.test(this.input.slice(this.pos,i)))return!1;if(e){var a=i+5,s;if(this.input.slice(i,a)!=="using"||a===this.input.length||le(s=this.fullCharCodeAt(a))||s===92)return!1;T.lastIndex=a;var n=T.exec(this.input);if(i=a+n[0].length,n&&R.test(this.input.slice(a,i)))return!1}var l=this.fullCharCodeAt(i);if(!U(l)&&l!==92)return!1;var u=i;do i+=l<=65535?1:2;while(le(l=this.fullCharCodeAt(i)));if(l===92)return!0;var c=this.input.slice(u,i);return!(wr.test(c)||t&&c==="of")};g.isAwaitUsing=function(e){return this.isUsingKeyword(!0,e)};g.isUsing=function(e){return this.isUsingKeyword(!1,e)};g.parseStatement=function(e,t,r){var i=this.type,a=this.startNode(),s;switch(this.isLet(e)&&(i=o._var,s="let"),i){case o._break:case o._continue:return this.parseBreakContinueStatement(a,i.keyword);case o._debugger:return this.parseDebuggerStatement(a);case o._do:return this.parseDoStatement(a);case o._for:return this.parseForStatement(a);case o._function:return e&&(this.strict||e!=="if"&&e!=="label")&&this.options.ecmaVersion>=6&&this.unexpected(),this.parseFunctionStatement(a,!1,!e);case o._class:return e&&this.unexpected(),this.parseClass(a,!0);case o._if:return this.parseIfStatement(a);case o._return:return this.parseReturnStatement(a);case o._switch:return this.parseSwitchStatement(a);case o._throw:return this.parseThrowStatement(a);case o._try:return this.parseTryStatement(a);case o._const:case o._var:return s=s||this.value,e&&s!=="var"&&this.unexpected(),this.parseVarStatement(a,s);case o._while:return this.parseWhileStatement(a);case o._with:return this.parseWithStatement(a);case o.braceL:return this.parseBlock(!0,a);case o.semi:return this.parseEmptyStatement(a);case o._export:case o._import:if(this.options.ecmaVersion>10&&i===o._import){T.lastIndex=this.pos;var n=T.exec(this.input),l=this.pos+n[0].length,u=this.input.charCodeAt(l);if(u===40||u===46)return this.parseExpressionStatement(a,this.parseExpression())}return this.options.allowImportExportEverywhere||(t||this.raise(this.start,"'import' and 'export' may only appear at the top level"),this.inModule||this.raise(this.start,"'import' and 'export' may appear only with 'sourceType: module'")),i===o._import?this.parseImport(a):this.parseExport(a,r);default:if(this.isAsyncFunction())return e&&this.unexpected(),this.next(),this.parseFunctionStatement(a,!0,!e);var c=this.isAwaitUsing(!1)?"await using":this.isUsing(!1)?"using":null;if(c)return this.allowUsing||this.raise(this.start,"Using declaration cannot appear in the top level when source type is `script` or in the bare case statement"),c==="await using"&&(this.canAwait||this.raise(this.start,"Await using cannot appear outside of async function"),this.next()),this.next(),this.parseVar(a,!1,c),this.semicolon(),this.finishNode(a,"VariableDeclaration");var p=this.value,h=this.parseExpression();return i===o.name&&h.type==="Identifier"&&this.eat(o.colon)?this.parseLabeledStatement(a,p,h,e):this.parseExpressionStatement(a,h)}};g.parseBreakContinueStatement=function(e,t){var r=t==="break";this.next(),this.eat(o.semi)||this.insertSemicolon()?e.label=null:this.type!==o.name?this.unexpected():(e.label=this.parseIdent(),this.semicolon());for(var i=0;i<this.labels.length;++i){var a=this.labels[i];if((e.label==null||a.name===e.label.name)&&(a.kind!=null&&(r||a.kind==="loop")||e.label&&r))break}return i===this.labels.length&&this.raise(e.start,"Unsyntactic "+t),this.finishNode(e,r?"BreakStatement":"ContinueStatement")};g.parseDebuggerStatement=function(e){return this.next(),this.semicolon(),this.finishNode(e,"DebuggerStatement")};g.parseDoStatement=function(e){return this.next(),this.labels.push(Zt),e.body=this.parseStatement("do"),this.labels.pop(),this.expect(o._while),e.test=this.parseParenExpression(),this.options.ecmaVersion>=6?this.eat(o.semi):this.semicolon(),this.finishNode(e,"DoWhileStatement")};g.parseForStatement=function(e){this.next();var t=this.options.ecmaVersion>=9&&this.canAwait&&this.eatContextual("await")?this.lastTokStart:-1;if(this.labels.push(Zt),this.enterScope(0),this.expect(o.parenL),this.type===o.semi)return t>-1&&this.unexpected(t),this.parseFor(e,null);var r=this.isLet();if(this.type===o._var||this.type===o._const||r){var i=this.startNode(),a=r?"let":this.value;return this.next(),this.parseVar(i,!0,a),this.finishNode(i,"VariableDeclaration"),this.parseForAfterInit(e,i,t)}var s=this.isContextual("let"),n=!1,l=this.isUsing(!0)?"using":this.isAwaitUsing(!0)?"await using":null;if(l){var u=this.startNode();return this.next(),l==="await using"&&(this.canAwait||this.raise(this.start,"Await using cannot appear outside of async function"),this.next()),this.parseVar(u,!0,l),this.finishNode(u,"VariableDeclaration"),this.parseForAfterInit(e,u,t)}var c=this.containsEsc,p=new He,h=this.start,O=t>-1?this.parseExprSubscripts(p,"await"):this.parseExpression(!0,p);return this.type===o._in||(n=this.options.ecmaVersion>=6&&this.isContextual("of"))?(t>-1?(this.type===o._in&&this.unexpected(t),e.await=!0):n&&this.options.ecmaVersion>=8&&(O.start===h&&!c&&O.type==="Identifier"&&O.name==="async"?this.unexpected():this.options.ecmaVersion>=9&&(e.await=!1)),s&&n&&this.raise(O.start,"The left-hand side of a for-of loop may not start with 'let'."),this.toAssignable(O,!1,p),this.checkLValPattern(O),this.parseForIn(e,O)):(this.checkExpressionErrors(p,!0),t>-1&&this.unexpected(t),this.parseFor(e,O))};g.parseForAfterInit=function(e,t,r){return(this.type===o._in||this.options.ecmaVersion>=6&&this.isContextual("of"))&&t.declarations.length===1?(this.options.ecmaVersion>=9&&(this.type===o._in?r>-1&&this.unexpected(r):e.await=r>-1),this.parseForIn(e,t)):(r>-1&&this.unexpected(r),this.parseFor(e,t))};g.parseFunctionStatement=function(e,t,r){return this.next(),this.parseFunction(e,Pe|(r?0:vt),!1,t)};g.parseIfStatement=function(e){return this.next(),e.test=this.parseParenExpression(),e.consequent=this.parseStatement("if"),e.alternate=this.eat(o._else)?this.parseStatement("if"):null,this.finishNode(e,"IfStatement")};g.parseReturnStatement=function(e){return this.allowReturn||this.raise(this.start,"'return' outside of function"),this.next(),this.eat(o.semi)||this.insertSemicolon()?e.argument=null:(e.argument=this.parseExpression(),this.semicolon()),this.finishNode(e,"ReturnStatement")};g.parseSwitchStatement=function(e){this.next(),e.discriminant=this.parseParenExpression(),e.cases=[],this.expect(o.braceL),this.labels.push(ls),this.enterScope(Cr);for(var t,r=!1;this.type!==o.braceR;)if(this.type===o._case||this.type===o._default){var i=this.type===o._case;t&&this.finishNode(t,"SwitchCase"),e.cases.push(t=this.startNode()),t.consequent=[],this.next(),i?t.test=this.parseExpression():(r&&this.raiseRecoverable(this.lastTokStart,"Multiple default clauses"),r=!0,t.test=null),this.expect(o.colon)}else t||this.unexpected(),t.consequent.push(this.parseStatement(null));return this.exitScope(),t&&this.finishNode(t,"SwitchCase"),this.next(),this.labels.pop(),this.finishNode(e,"SwitchStatement")};g.parseThrowStatement=function(e){return this.next(),R.test(this.input.slice(this.lastTokEnd,this.start))&&this.raise(this.lastTokEnd,"Illegal newline after throw"),e.argument=this.parseExpression(),this.semicolon(),this.finishNode(e,"ThrowStatement")};var us=[];g.parseCatchClauseParam=function(){var e=this.parseBindingAtom(),t=e.type==="Identifier";return this.enterScope(t?Er:0),this.checkLValPattern(e,t?Rr:ie),this.expect(o.parenR),e};g.parseTryStatement=function(e){if(this.next(),e.block=this.parseBlock(),e.handler=null,this.type===o._catch){var t=this.startNode();this.next(),this.eat(o.parenL)?t.param=this.parseCatchClauseParam():(this.options.ecmaVersion<10&&this.unexpected(),t.param=null,this.enterScope(0)),t.body=this.parseBlock(!1),this.exitScope(),e.handler=this.finishNode(t,"CatchClause")}return e.finalizer=this.eat(o._finally)?this.parseBlock():null,!e.handler&&!e.finalizer&&this.raise(e.start,"Missing catch or finally clause"),this.finishNode(e,"TryStatement")};g.parseVarStatement=function(e,t,r){return this.next(),this.parseVar(e,!1,t,r),this.semicolon(),this.finishNode(e,"VariableDeclaration")};g.parseWhileStatement=function(e){return this.next(),e.test=this.parseParenExpression(),this.labels.push(Zt),e.body=this.parseStatement("while"),this.labels.pop(),this.finishNode(e,"WhileStatement")};g.parseWithStatement=function(e){return this.strict&&this.raise(this.start,"'with' in strict mode"),this.next(),e.object=this.parseParenExpression(),e.body=this.parseStatement("with"),this.finishNode(e,"WithStatement")};g.parseEmptyStatement=function(e){return this.next(),this.finishNode(e,"EmptyStatement")};g.parseLabeledStatement=function(e,t,r,i){for(var a=0,s=this.labels;a<s.length;a+=1){var n=s[a];n.name===t&&this.raise(r.start,"Label '"+t+"' is already declared")}for(var l=this.type.isLoop?"loop":this.type===o._switch?"switch":null,u=this.labels.length-1;u>=0;u--){var c=this.labels[u];if(c.statementStart===e.start)c.statementStart=this.start,c.kind=l;else break}return this.labels.push({name:t,kind:l,statementStart:this.start}),e.body=this.parseStatement(i?i.indexOf("label")===-1?i+"label":i:"label"),this.labels.pop(),e.label=r,this.finishNode(e,"LabeledStatement")};g.parseExpressionStatement=function(e,t){return e.expression=t,this.semicolon(),this.finishNode(e,"ExpressionStatement")};g.parseBlock=function(e,t,r){for(e===void 0&&(e=!0),t===void 0&&(t=this.startNode()),t.body=[],this.expect(o.braceL),e&&this.enterScope(0);this.type!==o.braceR;){var i=this.parseStatement(null);t.body.push(i)}return r&&(this.strict=!1),this.next(),e&&this.exitScope(),this.finishNode(t,"BlockStatement")};g.parseFor=function(e,t){return e.init=t,this.expect(o.semi),e.test=this.type===o.semi?null:this.parseExpression(),this.expect(o.semi),e.update=this.type===o.parenR?null:this.parseExpression(),this.expect(o.parenR),e.body=this.parseStatement("for"),this.exitScope(),this.labels.pop(),this.finishNode(e,"ForStatement")};g.parseForIn=function(e,t){var r=this.type===o._in;return this.next(),t.type==="VariableDeclaration"&&t.declarations[0].init!=null&&(!r||this.options.ecmaVersion<8||this.strict||t.kind!=="var"||t.declarations[0].id.type!=="Identifier")&&this.raise(t.start,(r?"for-in":"for-of")+" loop variable declaration may not have an initializer"),e.left=t,e.right=r?this.parseExpression():this.parseMaybeAssign(),this.expect(o.parenR),e.body=this.parseStatement("for"),this.exitScope(),this.labels.pop(),this.finishNode(e,r?"ForInStatement":"ForOfStatement")};g.parseVar=function(e,t,r,i){for(e.declarations=[],e.kind=r;;){var a=this.startNode();if(this.parseVarId(a,r),this.eat(o.eq)?a.init=this.parseMaybeAssign(t):!i&&r==="const"&&!(this.type===o._in||this.options.ecmaVersion>=6&&this.isContextual("of"))?this.unexpected():!i&&(r==="using"||r==="await using")&&this.options.ecmaVersion>=17&&this.type!==o._in&&!this.isContextual("of")?this.raise(this.lastTokEnd,"Missing initializer in "+r+" declaration"):!i&&a.id.type!=="Identifier"&&!(t&&(this.type===o._in||this.isContextual("of")))?this.raise(this.lastTokEnd,"Complex binding patterns require an initialization value"):a.init=null,e.declarations.push(this.finishNode(a,"VariableDeclarator")),!this.eat(o.comma))break}return e};g.parseVarId=function(e,t){e.id=t==="using"||t==="await using"?this.parseIdent():this.parseBindingAtom(),this.checkLValPattern(e.id,t==="var"?Tt:ie,!1)};var Pe=1,vt=2,Lr=4;g.parseFunction=function(e,t,r,i,a){this.initFunction(e),(this.options.ecmaVersion>=9||this.options.ecmaVersion>=6&&!i)&&(this.type===o.star&&t&vt&&this.unexpected(),e.generator=this.eat(o.star)),this.options.ecmaVersion>=8&&(e.async=!!i),t&Pe&&(e.id=t&Lr&&this.type!==o.name?null:this.parseIdent(),e.id&&!(t&vt)&&this.checkLValSimple(e.id,this.strict||e.generator||e.async?this.treatFunctionsAsVar?Tt:ie:jr));var s=this.yieldPos,n=this.awaitPos,l=this.awaitIdentPos;return this.yieldPos=0,this.awaitPos=0,this.awaitIdentPos=0,this.enterScope(_t(e.async,e.generator)),t&Pe||(e.id=this.type===o.name?this.parseIdent():null),this.parseFunctionParams(e),this.parseFunctionBody(e,r,!1,a),this.yieldPos=s,this.awaitPos=n,this.awaitIdentPos=l,this.finishNode(e,t&Pe?"FunctionDeclaration":"FunctionExpression")};g.parseFunctionParams=function(e){this.expect(o.parenL),e.params=this.parseBindingList(o.parenR,!1,this.options.ecmaVersion>=8),this.checkYieldAwaitInDefaultParams()};g.parseClass=function(e,t){this.next();var r=this.strict;this.strict=!0,this.parseClassId(e,t),this.parseClassSuper(e);var i=this.enterClassBody(),a=this.startNode(),s=!1;for(a.body=[],this.expect(o.braceL);this.type!==o.braceR;){var n=this.parseClassElement(e.superClass!==null);n&&(a.body.push(n),n.type==="MethodDefinition"&&n.kind==="constructor"?(s&&this.raiseRecoverable(n.start,"Duplicate constructor in the same class"),s=!0):n.key&&n.key.type==="PrivateIdentifier"&&cs(i,n)&&this.raiseRecoverable(n.key.start,"Identifier '#"+n.key.name+"' has already been declared"))}return this.strict=r,this.next(),e.body=this.finishNode(a,"ClassBody"),this.exitClassBody(),this.finishNode(e,t?"ClassDeclaration":"ClassExpression")};g.parseClassElement=function(e){if(this.eat(o.semi))return null;var t=this.options.ecmaVersion,r=this.startNode(),i="",a=!1,s=!1,n="method",l=!1;if(this.eatContextual("static")){if(t>=13&&this.eat(o.braceL))return this.parseClassStaticBlock(r),r;this.isClassElementNameStart()||this.type===o.star?l=!0:i="static"}if(r.static=l,!i&&t>=8&&this.eatContextual("async")&&((this.isClassElementNameStart()||this.type===o.star)&&!this.canInsertSemicolon()?s=!0:i="async"),!i&&(t>=9||!s)&&this.eat(o.star)&&(a=!0),!i&&!s&&!a){var u=this.value;(this.eatContextual("get")||this.eatContextual("set"))&&(this.isClassElementNameStart()?n=u:i=u)}if(i?(r.computed=!1,r.key=this.startNodeAt(this.lastTokStart,this.lastTokStartLoc),r.key.name=i,this.finishNode(r.key,"Identifier")):this.parseClassElementName(r),t<13||this.type===o.parenL||n!=="method"||a||s){var c=!r.static&&ze(r,"constructor"),p=c&&e;c&&n!=="method"&&this.raise(r.key.start,"Constructor can't have get/set modifier"),r.kind=c?"constructor":n,this.parseClassMethod(r,a,s,p)}else this.parseClassField(r);return r};g.isClassElementNameStart=function(){return this.type===o.name||this.type===o.privateId||this.type===o.num||this.type===o.string||this.type===o.bracketL||this.type.keyword};g.parseClassElementName=function(e){this.type===o.privateId?(this.value==="constructor"&&this.raise(this.start,"Classes can't have an element named '#constructor'"),e.computed=!1,e.key=this.parsePrivateIdent()):this.parsePropertyName(e)};g.parseClassMethod=function(e,t,r,i){var a=e.key;e.kind==="constructor"?(t&&this.raise(a.start,"Constructor can't be a generator"),r&&this.raise(a.start,"Constructor can't be an async method")):e.static&&ze(e,"prototype")&&this.raise(a.start,"Classes may not have a static property named prototype");var s=e.value=this.parseMethod(t,r,i);return e.kind==="get"&&s.params.length!==0&&this.raiseRecoverable(s.start,"getter should have no params"),e.kind==="set"&&s.params.length!==1&&this.raiseRecoverable(s.start,"setter should have exactly one param"),e.kind==="set"&&s.params[0].type==="RestElement"&&this.raiseRecoverable(s.params[0].start,"Setter cannot use rest params"),this.finishNode(e,"MethodDefinition")};g.parseClassField=function(e){return ze(e,"constructor")?this.raise(e.key.start,"Classes can't have a field named 'constructor'"):e.static&&ze(e,"prototype")&&this.raise(e.key.start,"Classes can't have a static field named 'prototype'"),this.eat(o.eq)?(this.enterScope(Te|Fe),e.value=this.parseMaybeAssign(),this.exitScope()):e.value=null,this.semicolon(),this.finishNode(e,"PropertyDefinition")};g.parseClassStaticBlock=function(e){e.body=[];var t=this.labels;for(this.labels=[],this.enterScope(fe|Fe);this.type!==o.braceR;){var r=this.parseStatement(null);e.body.push(r)}return this.next(),this.exitScope(),this.labels=t,this.finishNode(e,"StaticBlock")};g.parseClassId=function(e,t){this.type===o.name?(e.id=this.parseIdent(),t&&this.checkLValSimple(e.id,ie,!1)):(t===!0&&this.unexpected(),e.id=null)};g.parseClassSuper=function(e){e.superClass=this.eat(o._extends)?this.parseExprSubscripts(null,!1):null};g.enterClassBody=function(){var e={declared:Object.create(null),used:[]};return this.privateNameStack.push(e),e.declared};g.exitClassBody=function(){var e=this.privateNameStack.pop(),t=e.declared,r=e.used;if(this.options.checkPrivateFields)for(var i=this.privateNameStack.length,a=i===0?null:this.privateNameStack[i-1],s=0;s<r.length;++s){var n=r[s];ve(t,n.name)||(a?a.used.push(n):this.raiseRecoverable(n.start,"Private field '#"+n.name+"' must be declared in an enclosing class"))}};function cs(e,t){var r=t.key.name,i=e[r],a="true";return t.type==="MethodDefinition"&&(t.kind==="get"||t.kind==="set")&&(a=(t.static?"s":"i")+t.kind),i==="iget"&&a==="iset"||i==="iset"&&a==="iget"||i==="sget"&&a==="sset"||i==="sset"&&a==="sget"?(e[r]="true",!1):i?!0:(e[r]=a,!1)}function ze(e,t){var r=e.computed,i=e.key;return!r&&(i.type==="Identifier"&&i.name===t||i.type==="Literal"&&i.value===t)}g.parseExportAllDeclaration=function(e,t){return this.options.ecmaVersion>=11&&(this.eatContextual("as")?(e.exported=this.parseModuleExportName(),this.checkExport(t,e.exported,this.lastTokStart)):e.exported=null),this.expectContextual("from"),this.type!==o.string&&this.unexpected(),e.source=this.parseExprAtom(),this.options.ecmaVersion>=16&&(e.attributes=this.parseWithClause()),this.semicolon(),this.finishNode(e,"ExportAllDeclaration")};g.parseExport=function(e,t){if(this.next(),this.eat(o.star))return this.parseExportAllDeclaration(e,t);if(this.eat(o._default))return this.checkExport(t,"default",this.lastTokStart),e.declaration=this.parseExportDefaultDeclaration(),this.finishNode(e,"ExportDefaultDeclaration");if(this.shouldParseExportStatement())e.declaration=this.parseExportDeclaration(e),e.declaration.type==="VariableDeclaration"?this.checkVariableExport(t,e.declaration.declarations):this.checkExport(t,e.declaration.id,e.declaration.id.start),e.specifiers=[],e.source=null,this.options.ecmaVersion>=16&&(e.attributes=[]);else{if(e.declaration=null,e.specifiers=this.parseExportSpecifiers(t),this.eatContextual("from"))this.type!==o.string&&this.unexpected(),e.source=this.parseExprAtom(),this.options.ecmaVersion>=16&&(e.attributes=this.parseWithClause());else{for(var r=0,i=e.specifiers;r<i.length;r+=1){var a=i[r];this.checkUnreserved(a.local),this.checkLocalExport(a.local),a.local.type==="Literal"&&this.raise(a.local.start,"A string literal cannot be used as an exported binding without `from`.")}e.source=null,this.options.ecmaVersion>=16&&(e.attributes=[])}this.semicolon()}return this.finishNode(e,"ExportNamedDeclaration")};g.parseExportDeclaration=function(e){return this.parseStatement(null)};g.parseExportDefaultDeclaration=function(){var e;if(this.type===o._function||(e=this.isAsyncFunction())){var t=this.startNode();return this.next(),e&&this.next(),this.parseFunction(t,Pe|Lr,!1,e)}else if(this.type===o._class){var r=this.startNode();return this.parseClass(r,"nullableID")}else{var i=this.parseMaybeAssign();return this.semicolon(),i}};g.checkExport=function(e,t,r){e&&(typeof t!="string"&&(t=t.type==="Identifier"?t.name:t.value),ve(e,t)&&this.raiseRecoverable(r,"Duplicate export '"+t+"'"),e[t]=!0)};g.checkPatternExport=function(e,t){var r=t.type;if(r==="Identifier")this.checkExport(e,t,t.start);else if(r==="ObjectPattern")for(var i=0,a=t.properties;i<a.length;i+=1){var s=a[i];this.checkPatternExport(e,s)}else if(r==="ArrayPattern")for(var n=0,l=t.elements;n<l.length;n+=1){var u=l[n];u&&this.checkPatternExport(e,u)}else r==="Property"?this.checkPatternExport(e,t.value):r==="AssignmentPattern"?this.checkPatternExport(e,t.left):r==="RestElement"&&this.checkPatternExport(e,t.argument)};g.checkVariableExport=function(e,t){if(e)for(var r=0,i=t;r<i.length;r+=1){var a=i[r];this.checkPatternExport(e,a.id)}};g.shouldParseExportStatement=function(){return this.type.keyword==="var"||this.type.keyword==="const"||this.type.keyword==="class"||this.type.keyword==="function"||this.isLet()||this.isAsyncFunction()};g.parseExportSpecifier=function(e){var t=this.startNode();return t.local=this.parseModuleExportName(),t.exported=this.eatContextual("as")?this.parseModuleExportName():t.local,this.checkExport(e,t.exported,t.exported.start),this.finishNode(t,"ExportSpecifier")};g.parseExportSpecifiers=function(e){var t=[],r=!0;for(this.expect(o.braceL);!this.eat(o.braceR);){if(r)r=!1;else if(this.expect(o.comma),this.afterTrailingComma(o.braceR))break;t.push(this.parseExportSpecifier(e))}return t};g.parseImport=function(e){return this.next(),this.type===o.string?(e.specifiers=us,e.source=this.parseExprAtom()):(e.specifiers=this.parseImportSpecifiers(),this.expectContextual("from"),e.source=this.type===o.string?this.parseExprAtom():this.unexpected()),this.options.ecmaVersion>=16&&(e.attributes=this.parseWithClause()),this.semicolon(),this.finishNode(e,"ImportDeclaration")};g.parseImportSpecifier=function(){var e=this.startNode();return e.imported=this.parseModuleExportName(),this.eatContextual("as")?e.local=this.parseIdent():(this.checkUnreserved(e.imported),e.local=e.imported),this.checkLValSimple(e.local,ie),this.finishNode(e,"ImportSpecifier")};g.parseImportDefaultSpecifier=function(){var e=this.startNode();return e.local=this.parseIdent(),this.checkLValSimple(e.local,ie),this.finishNode(e,"ImportDefaultSpecifier")};g.parseImportNamespaceSpecifier=function(){var e=this.startNode();return this.next(),this.expectContextual("as"),e.local=this.parseIdent(),this.checkLValSimple(e.local,ie),this.finishNode(e,"ImportNamespaceSpecifier")};g.parseImportSpecifiers=function(){var e=[],t=!0;if(this.type===o.name&&(e.push(this.parseImportDefaultSpecifier()),!this.eat(o.comma)))return e;if(this.type===o.star)return e.push(this.parseImportNamespaceSpecifier()),e;for(this.expect(o.braceL);!this.eat(o.braceR);){if(t)t=!1;else if(this.expect(o.comma),this.afterTrailingComma(o.braceR))break;e.push(this.parseImportSpecifier())}return e};g.parseWithClause=function(){var e=[];if(!this.eat(o._with))return e;this.expect(o.braceL);for(var t={},r=!0;!this.eat(o.braceR);){if(r)r=!1;else if(this.expect(o.comma),this.afterTrailingComma(o.braceR))break;var i=this.parseImportAttribute(),a=i.key.type==="Identifier"?i.key.name:i.key.value;ve(t,a)&&this.raiseRecoverable(i.key.start,"Duplicate attribute key '"+a+"'"),t[a]=!0,e.push(i)}return e};g.parseImportAttribute=function(){var e=this.startNode();return e.key=this.type===o.string?this.parseExprAtom():this.parseIdent(this.options.allowReserved!=="never"),this.expect(o.colon),this.type!==o.string&&this.unexpected(),e.value=this.parseExprAtom(),this.finishNode(e,"ImportAttribute")};g.parseModuleExportName=function(){if(this.options.ecmaVersion>=13&&this.type===o.string){var e=this.parseLiteral(this.value);return as.test(e.value)&&this.raise(e.start,"An export name cannot include a lone surrogate."),e}return this.parseIdent(!0)};g.adaptDirectivePrologue=function(e){for(var t=0;t<e.length&&this.isDirectiveCandidate(e[t]);++t)e[t].directive=e[t].expression.raw.slice(1,-1)};g.isDirectiveCandidate=function(e){return this.options.ecmaVersion>=5&&e.type==="ExpressionStatement"&&e.expression.type==="Literal"&&typeof e.expression.value=="string"&&(this.input[e.start]==='"'||this.input[e.start]==="'")};var z=$.prototype;z.toAssignable=function(e,t,r){if(this.options.ecmaVersion>=6&&e)switch(e.type){case"Identifier":this.inAsync&&e.name==="await"&&this.raise(e.start,"Cannot use 'await' as identifier inside an async function");break;case"ObjectPattern":case"ArrayPattern":case"AssignmentPattern":case"RestElement":break;case"ObjectExpression":e.type="ObjectPattern",r&&this.checkPatternErrors(r,!0);for(var i=0,a=e.properties;i<a.length;i+=1){var s=a[i];this.toAssignable(s,t),s.type==="RestElement"&&(s.argument.type==="ArrayPattern"||s.argument.type==="ObjectPattern")&&this.raise(s.argument.start,"Unexpected token")}break;case"Property":e.kind!=="init"&&this.raise(e.key.start,"Object pattern can't contain getter or setter"),this.toAssignable(e.value,t);break;case"ArrayExpression":e.type="ArrayPattern",r&&this.checkPatternErrors(r,!0),this.toAssignableList(e.elements,t);break;case"SpreadElement":e.type="RestElement",this.toAssignable(e.argument,t),e.argument.type==="AssignmentPattern"&&this.raise(e.argument.start,"Rest elements cannot have a default value");break;case"AssignmentExpression":e.operator!=="="&&this.raise(e.left.end,"Only '=' operator can be used for specifying default value."),e.type="AssignmentPattern",delete e.operator,this.toAssignable(e.left,t);break;case"ParenthesizedExpression":this.toAssignable(e.expression,t,r);break;case"ChainExpression":this.raiseRecoverable(e.start,"Optional chaining cannot appear in left-hand side");break;case"MemberExpression":if(!t)break;default:this.raise(e.start,"Assigning to rvalue")}else r&&this.checkPatternErrors(r,!0);return e};z.toAssignableList=function(e,t){for(var r=e.length,i=0;i<r;i++){var a=e[i];a&&this.toAssignable(a,t)}if(r){var s=e[r-1];this.options.ecmaVersion===6&&t&&s&&s.type==="RestElement"&&s.argument.type!=="Identifier"&&this.unexpected(s.argument.start)}return e};z.parseSpread=function(e){var t=this.startNode();return this.next(),t.argument=this.parseMaybeAssign(!1,e),this.finishNode(t,"SpreadElement")};z.parseRestBinding=function(){var e=this.startNode();return this.next(),this.options.ecmaVersion===6&&this.type!==o.name&&this.unexpected(),e.argument=this.parseBindingAtom(),this.finishNode(e,"RestElement")};z.parseBindingAtom=function(){if(this.options.ecmaVersion>=6)switch(this.type){case o.bracketL:var e=this.startNode();return this.next(),e.elements=this.parseBindingList(o.bracketR,!0,!0),this.finishNode(e,"ArrayPattern");case o.braceL:return this.parseObj(!0)}return this.parseIdent()};z.parseBindingList=function(e,t,r,i){for(var a=[],s=!0;!this.eat(e);)if(s?s=!1:this.expect(o.comma),t&&this.type===o.comma)a.push(null);else{if(r&&this.afterTrailingComma(e))break;if(this.type===o.ellipsis){var n=this.parseRestBinding();this.parseBindingListItem(n),a.push(n),this.type===o.comma&&this.raiseRecoverable(this.start,"Comma is not permitted after the rest element"),this.expect(e);break}else a.push(this.parseAssignableListItem(i))}return a};z.parseAssignableListItem=function(e){var t=this.parseMaybeDefault(this.start,this.startLoc);return this.parseBindingListItem(t),t};z.parseBindingListItem=function(e){return e};z.parseMaybeDefault=function(e,t,r){if(r=r||this.parseBindingAtom(),this.options.ecmaVersion<6||!this.eat(o.eq))return r;var i=this.startNodeAt(e,t);return i.left=r,i.right=this.parseMaybeAssign(),this.finishNode(i,"AssignmentPattern")};z.checkLValSimple=function(e,t,r){t===void 0&&(t=Ye);var i=t!==Ye;switch(e.type){case"Identifier":this.strict&&this.reservedWordsStrictBind.test(e.name)&&this.raiseRecoverable(e.start,(i?"Binding ":"Assigning to ")+e.name+" in strict mode"),i&&(t===ie&&e.name==="let"&&this.raiseRecoverable(e.start,"let is disallowed as a lexically bound name"),r&&(ve(r,e.name)&&this.raiseRecoverable(e.start,"Argument name clash"),r[e.name]=!0),t!==Xr&&this.declareName(e.name,t,e.start));break;case"ChainExpression":this.raiseRecoverable(e.start,"Optional chaining cannot appear in left-hand side");break;case"MemberExpression":i&&this.raiseRecoverable(e.start,"Binding member expression");break;case"ParenthesizedExpression":return i&&this.raiseRecoverable(e.start,"Binding parenthesized expression"),this.checkLValSimple(e.expression,t,r);default:this.raise(e.start,(i?"Binding":"Assigning to")+" rvalue")}};z.checkLValPattern=function(e,t,r){switch(t===void 0&&(t=Ye),e.type){case"ObjectPattern":for(var i=0,a=e.properties;i<a.length;i+=1){var s=a[i];this.checkLValInnerPattern(s,t,r)}break;case"ArrayPattern":for(var n=0,l=e.elements;n<l.length;n+=1){var u=l[n];u&&this.checkLValInnerPattern(u,t,r)}break;default:this.checkLValSimple(e,t,r)}};z.checkLValInnerPattern=function(e,t,r){switch(t===void 0&&(t=Ye),e.type){case"Property":this.checkLValInnerPattern(e.value,t,r);break;case"AssignmentPattern":this.checkLValPattern(e.left,t,r);break;case"RestElement":this.checkLValPattern(e.argument,t,r);break;default:this.checkLValPattern(e,t,r)}};var q=function(t,r,i,a,s){this.token=t,this.isExpr=!!r,this.preserveSpace=!!i,this.override=a,this.generator=!!s},Q={b_stat:new q("{",!1),b_expr:new q("{",!0),b_tmpl:new q("${",!1),p_stat:new q("(",!1),p_expr:new q("(",!0),q_tmpl:new q("`",!0,!0,function(e){return e.tryReadTemplateToken()}),f_stat:new q("function",!1),f_expr:new q("function",!0),f_expr_gen:new q("function",!0,!1,null,!0),f_gen:new q("function",!1,!1,null,!0)},be=$.prototype;be.initialContext=function(){return[Q.b_stat]};be.curContext=function(){return this.context[this.context.length-1]};be.braceIsBlock=function(e){var t=this.curContext();return t===Q.f_expr||t===Q.f_stat?!0:e===o.colon&&(t===Q.b_stat||t===Q.b_expr)?!t.isExpr:e===o._return||e===o.name&&this.exprAllowed?R.test(this.input.slice(this.lastTokEnd,this.start)):e===o._else||e===o.semi||e===o.eof||e===o.parenR||e===o.arrow?!0:e===o.braceL?t===Q.b_stat:e===o._var||e===o._const||e===o.name?!1:!this.exprAllowed};be.inGeneratorContext=function(){for(var e=this.context.length-1;e>=1;e--){var t=this.context[e];if(t.token==="function")return t.generator}return!1};be.updateContext=function(e){var t,r=this.type;r.keyword&&e===o.dot?this.exprAllowed=!1:(t=r.updateContext)?t.call(this,e):this.exprAllowed=r.beforeExpr};be.overrideContext=function(e){this.curContext()!==e&&(this.context[this.context.length-1]=e)};o.parenR.updateContext=o.braceR.updateContext=function(){if(this.context.length===1){this.exprAllowed=!0;return}var e=this.context.pop();e===Q.b_stat&&this.curContext().token==="function"&&(e=this.context.pop()),this.exprAllowed=!e.isExpr};o.braceL.updateContext=function(e){this.context.push(this.braceIsBlock(e)?Q.b_stat:Q.b_expr),this.exprAllowed=!0};o.dollarBraceL.updateContext=function(){this.context.push(Q.b_tmpl),this.exprAllowed=!0};o.parenL.updateContext=function(e){var t=e===o._if||e===o._for||e===o._with||e===o._while;this.context.push(t?Q.p_stat:Q.p_expr),this.exprAllowed=!0};o.incDec.updateContext=function(){};o._function.updateContext=o._class.updateContext=function(e){e.beforeExpr&&e!==o._else&&!(e===o.semi&&this.curContext()!==Q.p_stat)&&!(e===o._return&&R.test(this.input.slice(this.lastTokEnd,this.start)))&&!((e===o.colon||e===o.braceL)&&this.curContext()===Q.b_stat)?this.context.push(Q.f_expr):this.context.push(Q.f_stat),this.exprAllowed=!1};o.colon.updateContext=function(){this.curContext().token==="function"&&this.context.pop(),this.exprAllowed=!0};o.backQuote.updateContext=function(){this.curContext()===Q.q_tmpl?this.context.pop():this.context.push(Q.q_tmpl),this.exprAllowed=!1};o.star.updateContext=function(e){if(e===o._function){var t=this.context.length-1;this.context[t]===Q.f_expr?this.context[t]=Q.f_expr_gen:this.context[t]=Q.f_gen}this.exprAllowed=!0};o.name.updateContext=function(e){var t=!1;this.options.ecmaVersion>=6&&e!==o.dot&&(this.value==="of"&&!this.exprAllowed||this.value==="yield"&&this.inGeneratorContext())&&(t=!0),this.exprAllowed=t};var v=$.prototype;v.checkPropClash=function(e,t,r){if(!(this.options.ecmaVersion>=9&&e.type==="SpreadElement")&&!(this.options.ecmaVersion>=6&&(e.computed||e.method||e.shorthand))){var i=e.key,a;switch(i.type){case"Identifier":a=i.name;break;case"Literal":a=String(i.value);break;default:return}var s=e.kind;if(this.options.ecmaVersion>=6){a==="__proto__"&&s==="init"&&(t.proto&&(r?r.doubleProto<0&&(r.doubleProto=i.start):this.raiseRecoverable(i.start,"Redefinition of __proto__ property")),t.proto=!0);return}a="$"+a;var n=t[a];if(n){var l;s==="init"?l=this.strict&&n.init||n.get||n.set:l=n.init||n[s],l&&this.raiseRecoverable(i.start,"Redefinition of property")}else n=t[a]={init:!1,get:!1,set:!1};n[s]=!0}};v.parseExpression=function(e,t){var r=this.start,i=this.startLoc,a=this.parseMaybeAssign(e,t);if(this.type===o.comma){var s=this.startNodeAt(r,i);for(s.expressions=[a];this.eat(o.comma);)s.expressions.push(this.parseMaybeAssign(e,t));return this.finishNode(s,"SequenceExpression")}return a};v.parseMaybeAssign=function(e,t,r){if(this.isContextual("yield")){if(this.inGenerator)return this.parseYield(e);this.exprAllowed=!1}var i=!1,a=-1,s=-1,n=-1;t?(a=t.parenthesizedAssign,s=t.trailingComma,n=t.doubleProto,t.parenthesizedAssign=t.trailingComma=-1):(t=new He,i=!0);var l=this.start,u=this.startLoc;(this.type===o.parenL||this.type===o.name)&&(this.potentialArrowAt=this.start,this.potentialArrowInForAwait=e==="await");var c=this.parseMaybeConditional(e,t);if(r&&(c=r.call(this,c,l,u)),this.type.isAssign){var p=this.startNodeAt(l,u);return p.operator=this.value,this.type===o.eq&&(c=this.toAssignable(c,!1,t)),i||(t.parenthesizedAssign=t.trailingComma=t.doubleProto=-1),t.shorthandAssign>=c.start&&(t.shorthandAssign=-1),this.type===o.eq?this.checkLValPattern(c):this.checkLValSimple(c),p.left=c,this.next(),p.right=this.parseMaybeAssign(e),n>-1&&(t.doubleProto=n),this.finishNode(p,"AssignmentExpression")}else i&&this.checkExpressionErrors(t,!0);return a>-1&&(t.parenthesizedAssign=a),s>-1&&(t.trailingComma=s),c};v.parseMaybeConditional=function(e,t){var r=this.start,i=this.startLoc,a=this.parseExprOps(e,t);if(this.checkExpressionErrors(t))return a;if(this.eat(o.question)){var s=this.startNodeAt(r,i);return s.test=a,s.consequent=this.parseMaybeAssign(),this.expect(o.colon),s.alternate=this.parseMaybeAssign(e),this.finishNode(s,"ConditionalExpression")}return a};v.parseExprOps=function(e,t){var r=this.start,i=this.startLoc,a=this.parseMaybeUnary(t,!1,!1,e);return this.checkExpressionErrors(t)||a.start===r&&a.type==="ArrowFunctionExpression"?a:this.parseExprOp(a,r,i,-1,e)};v.parseExprOp=function(e,t,r,i,a){var s=this.type.binop;if(s!=null&&(!a||this.type!==o._in)&&s>i){var n=this.type===o.logicalOR||this.type===o.logicalAND,l=this.type===o.coalesce;l&&(s=o.logicalAND.binop);var u=this.value;this.next();var c=this.start,p=this.startLoc,h=this.parseExprOp(this.parseMaybeUnary(null,!1,!1,a),c,p,s,a),O=this.buildBinary(t,r,e,h,u,n||l);return(n&&this.type===o.coalesce||l&&(this.type===o.logicalOR||this.type===o.logicalAND))&&this.raiseRecoverable(this.start,"Logical expressions and coalesce expressions cannot be mixed. Wrap either by parentheses"),this.parseExprOp(O,t,r,i,a)}return e};v.buildBinary=function(e,t,r,i,a,s){i.type==="PrivateIdentifier"&&this.raise(i.start,"Private identifier can only be left side of binary expression");var n=this.startNodeAt(e,t);return n.left=r,n.operator=a,n.right=i,this.finishNode(n,s?"LogicalExpression":"BinaryExpression")};v.parseMaybeUnary=function(e,t,r,i){var a=this.start,s=this.startLoc,n;if(this.isContextual("await")&&this.canAwait)n=this.parseAwait(i),t=!0;else if(this.type.prefix){var l=this.startNode(),u=this.type===o.incDec;l.operator=this.value,l.prefix=!0,this.next(),l.argument=this.parseMaybeUnary(null,!0,u,i),this.checkExpressionErrors(e,!0),u?this.checkLValSimple(l.argument):this.strict&&l.operator==="delete"&&Ir(l.argument)?this.raiseRecoverable(l.start,"Deleting local variable in strict mode"):l.operator==="delete"&&bt(l.argument)?this.raiseRecoverable(l.start,"Private fields can not be deleted"):t=!0,n=this.finishNode(l,u?"UpdateExpression":"UnaryExpression")}else if(!t&&this.type===o.privateId)(i||this.privateNameStack.length===0)&&this.options.checkPrivateFields&&this.unexpected(),n=this.parsePrivateIdent(),this.type!==o._in&&this.unexpected();else{if(n=this.parseExprSubscripts(e,i),this.checkExpressionErrors(e))return n;for(;this.type.postfix&&!this.canInsertSemicolon();){var c=this.startNodeAt(a,s);c.operator=this.value,c.prefix=!1,c.argument=n,this.checkLValSimple(n),this.next(),n=this.finishNode(c,"UpdateExpression")}}if(!r&&this.eat(o.starstar))if(t)this.unexpected(this.lastTokStart);else return this.buildBinary(a,s,n,this.parseMaybeUnary(null,!1,!1,i),"**",!1);else return n};function Ir(e){return e.type==="Identifier"||e.type==="ParenthesizedExpression"&&Ir(e.expression)}function bt(e){return e.type==="MemberExpression"&&e.property.type==="PrivateIdentifier"||e.type==="ChainExpression"&&bt(e.expression)||e.type==="ParenthesizedExpression"&&bt(e.expression)}v.parseExprSubscripts=function(e,t){var r=this.start,i=this.startLoc,a=this.parseExprAtom(e,t);if(a.type==="ArrowFunctionExpression"&&this.input.slice(this.lastTokStart,this.lastTokEnd)!==")")return a;var s=this.parseSubscripts(a,r,i,!1,t);return e&&s.type==="MemberExpression"&&(e.parenthesizedAssign>=s.start&&(e.parenthesizedAssign=-1),e.parenthesizedBind>=s.start&&(e.parenthesizedBind=-1),e.trailingComma>=s.start&&(e.trailingComma=-1)),s};v.parseSubscripts=function(e,t,r,i,a){for(var s=this.options.ecmaVersion>=8&&e.type==="Identifier"&&e.name==="async"&&this.lastTokEnd===e.end&&!this.canInsertSemicolon()&&e.end-e.start===5&&this.potentialArrowAt===e.start,n=!1;;){var l=this.parseSubscript(e,t,r,i,s,n,a);if(l.optional&&(n=!0),l===e||l.type==="ArrowFunctionExpression"){if(n){var u=this.startNodeAt(t,r);u.expression=l,l=this.finishNode(u,"ChainExpression")}return l}e=l}};v.shouldParseAsyncArrow=function(){return!this.canInsertSemicolon()&&this.eat(o.arrow)};v.parseSubscriptAsyncArrow=function(e,t,r,i){return this.parseArrowExpression(this.startNodeAt(e,t),r,!0,i)};v.parseSubscript=function(e,t,r,i,a,s,n){var l=this.options.ecmaVersion>=11,u=l&&this.eat(o.questionDot);i&&u&&this.raise(this.lastTokStart,"Optional chaining cannot appear in the callee of new expressions");var c=this.eat(o.bracketL);if(c||u&&this.type!==o.parenL&&this.type!==o.backQuote||this.eat(o.dot)){var p=this.startNodeAt(t,r);p.object=e,c?(p.property=this.parseExpression(),this.expect(o.bracketR)):this.type===o.privateId&&e.type!=="Super"?p.property=this.parsePrivateIdent():p.property=this.parseIdent(this.options.allowReserved!=="never"),p.computed=!!c,l&&(p.optional=u),e=this.finishNode(p,"MemberExpression")}else if(!i&&this.eat(o.parenL)){var h=new He,O=this.yieldPos,f=this.awaitPos,y=this.awaitIdentPos;this.yieldPos=0,this.awaitPos=0,this.awaitIdentPos=0;var k=this.parseExprList(o.parenR,this.options.ecmaVersion>=8,!1,h);if(a&&!u&&this.shouldParseAsyncArrow())return this.checkPatternErrors(h,!1),this.checkYieldAwaitInDefaultParams(),this.awaitIdentPos>0&&this.raise(this.awaitIdentPos,"Cannot use 'await' as identifier inside an async function"),this.yieldPos=O,this.awaitPos=f,this.awaitIdentPos=y,this.parseSubscriptAsyncArrow(t,r,k,n);this.checkExpressionErrors(h,!0),this.yieldPos=O||this.yieldPos,this.awaitPos=f||this.awaitPos,this.awaitIdentPos=y||this.awaitIdentPos;var M=this.startNodeAt(t,r);M.callee=e,M.arguments=k,l&&(M.optional=u),e=this.finishNode(M,"CallExpression")}else if(this.type===o.backQuote){(u||s)&&this.raise(this.start,"Optional chaining cannot appear in the tag of tagged template expressions");var K=this.startNodeAt(t,r);K.tag=e,K.quasi=this.parseTemplate({isTagged:!0}),e=this.finishNode(K,"TaggedTemplateExpression")}return e};v.parseExprAtom=function(e,t,r){this.type===o.slash&&this.readRegexp();var i,a=this.potentialArrowAt===this.start;switch(this.type){case o._super:return this.allowSuper||this.raise(this.start,"'super' keyword outside a method"),i=this.startNode(),this.next(),this.type===o.parenL&&!this.allowDirectSuper&&this.raise(i.start,"super() call outside constructor of a subclass"),this.type!==o.dot&&this.type!==o.bracketL&&this.type!==o.parenL&&this.unexpected(),this.finishNode(i,"Super");case o._this:return i=this.startNode(),this.next(),this.finishNode(i,"ThisExpression");case o.name:var s=this.start,n=this.startLoc,l=this.containsEsc,u=this.parseIdent(!1);if(this.options.ecmaVersion>=8&&!l&&u.name==="async"&&!this.canInsertSemicolon()&&this.eat(o._function))return this.overrideContext(Q.f_expr),this.parseFunction(this.startNodeAt(s,n),0,!1,!0,t);if(a&&!this.canInsertSemicolon()){if(this.eat(o.arrow))return this.parseArrowExpression(this.startNodeAt(s,n),[u],!1,t);if(this.options.ecmaVersion>=8&&u.name==="async"&&this.type===o.name&&!l&&(!this.potentialArrowInForAwait||this.value!=="of"||this.containsEsc))return u=this.parseIdent(!1),(this.canInsertSemicolon()||!this.eat(o.arrow))&&this.unexpected(),this.parseArrowExpression(this.startNodeAt(s,n),[u],!0,t)}return u;case o.regexp:var c=this.value;return i=this.parseLiteral(c.value),i.regex={pattern:c.pattern,flags:c.flags},i;case o.num:case o.string:return this.parseLiteral(this.value);case o._null:case o._true:case o._false:return i=this.startNode(),i.value=this.type===o._null?null:this.type===o._true,i.raw=this.type.keyword,this.next(),this.finishNode(i,"Literal");case o.parenL:var p=this.start,h=this.parseParenAndDistinguishExpression(a,t);return e&&(e.parenthesizedAssign<0&&!this.isSimpleAssignTarget(h)&&(e.parenthesizedAssign=p),e.parenthesizedBind<0&&(e.parenthesizedBind=p)),h;case o.bracketL:return i=this.startNode(),this.next(),i.elements=this.parseExprList(o.bracketR,!0,!0,e),this.finishNode(i,"ArrayExpression");case o.braceL:return this.overrideContext(Q.b_expr),this.parseObj(!1,e);case o._function:return i=this.startNode(),this.next(),this.parseFunction(i,0);case o._class:return this.parseClass(this.startNode(),!1);case o._new:return this.parseNew();case o.backQuote:return this.parseTemplate();case o._import:return this.options.ecmaVersion>=11?this.parseExprImport(r):this.unexpected();default:return this.parseExprAtomDefault()}};v.parseExprAtomDefault=function(){this.unexpected()};v.parseExprImport=function(e){var t=this.startNode();if(this.containsEsc&&this.raiseRecoverable(this.start,"Escape sequence in keyword import"),this.next(),this.type===o.parenL&&!e)return this.parseDynamicImport(t);if(this.type===o.dot){var r=this.startNodeAt(t.start,t.loc&&t.loc.start);return r.name="import",t.meta=this.finishNode(r,"Identifier"),this.parseImportMeta(t)}else this.unexpected()};v.parseDynamicImport=function(e){if(this.next(),e.source=this.parseMaybeAssign(),this.options.ecmaVersion>=16)this.eat(o.parenR)?e.options=null:(this.expect(o.comma),this.afterTrailingComma(o.parenR)?e.options=null:(e.options=this.parseMaybeAssign(),this.eat(o.parenR)||(this.expect(o.comma),this.afterTrailingComma(o.parenR)||this.unexpected())));else if(!this.eat(o.parenR)){var t=this.start;this.eat(o.comma)&&this.eat(o.parenR)?this.raiseRecoverable(t,"Trailing comma is not allowed in import()"):this.unexpected(t)}return this.finishNode(e,"ImportExpression")};v.parseImportMeta=function(e){this.next();var t=this.containsEsc;return e.property=this.parseIdent(!0),e.property.name!=="meta"&&this.raiseRecoverable(e.property.start,"The only valid meta property for import is 'import.meta'"),t&&this.raiseRecoverable(e.start,"'import.meta' must not contain escaped characters"),this.options.sourceType!=="module"&&!this.options.allowImportExportEverywhere&&this.raiseRecoverable(e.start,"Cannot use 'import.meta' outside a module"),this.finishNode(e,"MetaProperty")};v.parseLiteral=function(e){var t=this.startNode();return t.value=e,t.raw=this.input.slice(this.start,this.end),t.raw.charCodeAt(t.raw.length-1)===110&&(t.bigint=t.value!=null?t.value.toString():t.raw.slice(0,-1).replace(/_/g,"")),this.next(),this.finishNode(t,"Literal")};v.parseParenExpression=function(){this.expect(o.parenL);var e=this.parseExpression();return this.expect(o.parenR),e};v.shouldParseArrow=function(e){return!this.canInsertSemicolon()};v.parseParenAndDistinguishExpression=function(e,t){var r=this.start,i=this.startLoc,a,s=this.options.ecmaVersion>=8;if(this.options.ecmaVersion>=6){this.next();var n=this.start,l=this.startLoc,u=[],c=!0,p=!1,h=new He,O=this.yieldPos,f=this.awaitPos,y;for(this.yieldPos=0,this.awaitPos=0;this.type!==o.parenR;)if(c?c=!1:this.expect(o.comma),s&&this.afterTrailingComma(o.parenR,!0)){p=!0;break}else if(this.type===o.ellipsis){y=this.start,u.push(this.parseParenItem(this.parseRestBinding())),this.type===o.comma&&this.raiseRecoverable(this.start,"Comma is not permitted after the rest element");break}else u.push(this.parseMaybeAssign(!1,h,this.parseParenItem));var k=this.lastTokEnd,M=this.lastTokEndLoc;if(this.expect(o.parenR),e&&this.shouldParseArrow(u)&&this.eat(o.arrow))return this.checkPatternErrors(h,!1),this.checkYieldAwaitInDefaultParams(),this.yieldPos=O,this.awaitPos=f,this.parseParenArrowList(r,i,u,t);(!u.length||p)&&this.unexpected(this.lastTokStart),y&&this.unexpected(y),this.checkExpressionErrors(h,!0),this.yieldPos=O||this.yieldPos,this.awaitPos=f||this.awaitPos,u.length>1?(a=this.startNodeAt(n,l),a.expressions=u,this.finishNodeAt(a,"SequenceExpression",k,M)):a=u[0]}else a=this.parseParenExpression();if(this.options.preserveParens){var K=this.startNodeAt(r,i);return K.expression=a,this.finishNode(K,"ParenthesizedExpression")}else return a};v.parseParenItem=function(e){return e};v.parseParenArrowList=function(e,t,r,i){return this.parseArrowExpression(this.startNodeAt(e,t),r,!1,i)};var ps=[];v.parseNew=function(){this.containsEsc&&this.raiseRecoverable(this.start,"Escape sequence in keyword new");var e=this.startNode();if(this.next(),this.options.ecmaVersion>=6&&this.type===o.dot){var t=this.startNodeAt(e.start,e.loc&&e.loc.start);t.name="new",e.meta=this.finishNode(t,"Identifier"),this.next();var r=this.containsEsc;return e.property=this.parseIdent(!0),e.property.name!=="target"&&this.raiseRecoverable(e.property.start,"The only valid meta property for new is 'new.target'"),r&&this.raiseRecoverable(e.start,"'new.target' must not contain escaped characters"),this.allowNewDotTarget||this.raiseRecoverable(e.start,"'new.target' can only be used in functions and class static block"),this.finishNode(e,"MetaProperty")}var i=this.start,a=this.startLoc;return e.callee=this.parseSubscripts(this.parseExprAtom(null,!1,!0),i,a,!0,!1),this.eat(o.parenL)?e.arguments=this.parseExprList(o.parenR,this.options.ecmaVersion>=8,!1):e.arguments=ps,this.finishNode(e,"NewExpression")};v.parseTemplateElement=function(e){var t=e.isTagged,r=this.startNode();return this.type===o.invalidTemplate?(t||this.raiseRecoverable(this.start,"Bad escape sequence in untagged template literal"),r.value={raw:this.value.replace(/\r\n?/g,`
`),cooked:null}):r.value={raw:this.input.slice(this.start,this.end).replace(/\r\n?/g,`
`),cooked:this.value},this.next(),r.tail=this.type===o.backQuote,this.finishNode(r,"TemplateElement")};v.parseTemplate=function(e){e===void 0&&(e={});var t=e.isTagged;t===void 0&&(t=!1);var r=this.startNode();this.next(),r.expressions=[];var i=this.parseTemplateElement({isTagged:t});for(r.quasis=[i];!i.tail;)this.type===o.eof&&this.raise(this.pos,"Unterminated template literal"),this.expect(o.dollarBraceL),r.expressions.push(this.parseExpression()),this.expect(o.braceR),r.quasis.push(i=this.parseTemplateElement({isTagged:t}));return this.next(),this.finishNode(r,"TemplateLiteral")};v.isAsyncProp=function(e){return!e.computed&&e.key.type==="Identifier"&&e.key.name==="async"&&(this.type===o.name||this.type===o.num||this.type===o.string||this.type===o.bracketL||this.type.keyword||this.options.ecmaVersion>=9&&this.type===o.star)&&!R.test(this.input.slice(this.lastTokEnd,this.start))};v.parseObj=function(e,t){var r=this.startNode(),i=!0,a={};for(r.properties=[],this.next();!this.eat(o.braceR);){if(i)i=!1;else if(this.expect(o.comma),this.options.ecmaVersion>=5&&this.afterTrailingComma(o.braceR))break;var s=this.parseProperty(e,t);e||this.checkPropClash(s,a,t),r.properties.push(s)}return this.finishNode(r,e?"ObjectPattern":"ObjectExpression")};v.parseProperty=function(e,t){var r=this.startNode(),i,a,s,n;if(this.options.ecmaVersion>=9&&this.eat(o.ellipsis))return e?(r.argument=this.parseIdent(!1),this.type===o.comma&&this.raiseRecoverable(this.start,"Comma is not permitted after the rest element"),this.finishNode(r,"RestElement")):(r.argument=this.parseMaybeAssign(!1,t),this.type===o.comma&&t&&t.trailingComma<0&&(t.trailingComma=this.start),this.finishNode(r,"SpreadElement"));this.options.ecmaVersion>=6&&(r.method=!1,r.shorthand=!1,(e||t)&&(s=this.start,n=this.startLoc),e||(i=this.eat(o.star)));var l=this.containsEsc;return this.parsePropertyName(r),!e&&!l&&this.options.ecmaVersion>=8&&!i&&this.isAsyncProp(r)?(a=!0,i=this.options.ecmaVersion>=9&&this.eat(o.star),this.parsePropertyName(r)):a=!1,this.parsePropertyValue(r,e,i,a,s,n,t,l),this.finishNode(r,"Property")};v.parseGetterSetter=function(e){var t=e.key.name;this.parsePropertyName(e),e.value=this.parseMethod(!1),e.kind=t;var r=e.kind==="get"?0:1;if(e.value.params.length!==r){var i=e.value.start;e.kind==="get"?this.raiseRecoverable(i,"getter should have no params"):this.raiseRecoverable(i,"setter should have exactly one param")}else e.kind==="set"&&e.value.params[0].type==="RestElement"&&this.raiseRecoverable(e.value.params[0].start,"Setter cannot use rest params")};v.parsePropertyValue=function(e,t,r,i,a,s,n,l){(r||i)&&this.type===o.colon&&this.unexpected(),this.eat(o.colon)?(e.value=t?this.parseMaybeDefault(this.start,this.startLoc):this.parseMaybeAssign(!1,n),e.kind="init"):this.options.ecmaVersion>=6&&this.type===o.parenL?(t&&this.unexpected(),e.method=!0,e.value=this.parseMethod(r,i),e.kind="init"):!t&&!l&&this.options.ecmaVersion>=5&&!e.computed&&e.key.type==="Identifier"&&(e.key.name==="get"||e.key.name==="set")&&this.type!==o.comma&&this.type!==o.braceR&&this.type!==o.eq?((r||i)&&this.unexpected(),this.parseGetterSetter(e)):this.options.ecmaVersion>=6&&!e.computed&&e.key.type==="Identifier"?((r||i)&&this.unexpected(),this.checkUnreserved(e.key),e.key.name==="await"&&!this.awaitIdentPos&&(this.awaitIdentPos=a),t?e.value=this.parseMaybeDefault(a,s,this.copyNode(e.key)):this.type===o.eq&&n?(n.shorthandAssign<0&&(n.shorthandAssign=this.start),e.value=this.parseMaybeDefault(a,s,this.copyNode(e.key))):e.value=this.copyNode(e.key),e.kind="init",e.shorthand=!0):this.unexpected()};v.parsePropertyName=function(e){if(this.options.ecmaVersion>=6){if(this.eat(o.bracketL))return e.computed=!0,e.key=this.parseMaybeAssign(),this.expect(o.bracketR),e.key;e.computed=!1}return e.key=this.type===o.num||this.type===o.string?this.parseExprAtom():this.parseIdent(this.options.allowReserved!=="never")};v.initFunction=function(e){e.id=null,this.options.ecmaVersion>=6&&(e.generator=e.expression=!1),this.options.ecmaVersion>=8&&(e.async=!1)};v.parseMethod=function(e,t,r){var i=this.startNode(),a=this.yieldPos,s=this.awaitPos,n=this.awaitIdentPos;return this.initFunction(i),this.options.ecmaVersion>=6&&(i.generator=e),this.options.ecmaVersion>=8&&(i.async=!!t),this.yieldPos=0,this.awaitPos=0,this.awaitIdentPos=0,this.enterScope(_t(t,i.generator)|Fe|(r?Ar:0)),this.expect(o.parenL),i.params=this.parseBindingList(o.parenR,!1,this.options.ecmaVersion>=8),this.checkYieldAwaitInDefaultParams(),this.parseFunctionBody(i,!1,!0,!1),this.yieldPos=a,this.awaitPos=s,this.awaitIdentPos=n,this.finishNode(i,"FunctionExpression")};v.parseArrowExpression=function(e,t,r,i){var a=this.yieldPos,s=this.awaitPos,n=this.awaitIdentPos;return this.enterScope(_t(r,!1)|$t),this.initFunction(e),this.options.ecmaVersion>=8&&(e.async=!!r),this.yieldPos=0,this.awaitPos=0,this.awaitIdentPos=0,e.params=this.toAssignableList(t,!0),this.parseFunctionBody(e,!0,!1,i),this.yieldPos=a,this.awaitPos=s,this.awaitIdentPos=n,this.finishNode(e,"ArrowFunctionExpression")};v.parseFunctionBody=function(e,t,r,i){var a=t&&this.type!==o.braceL,s=this.strict,n=!1;if(a)e.body=this.parseMaybeAssign(i),e.expression=!0,this.checkParams(e,!1);else{var l=this.options.ecmaVersion>=7&&!this.isSimpleParamList(e.params);(!s||l)&&(n=this.strictDirective(this.end),n&&l&&this.raiseRecoverable(e.start,"Illegal 'use strict' directive in function with non-simple parameter list"));var u=this.labels;this.labels=[],n&&(this.strict=!0),this.checkParams(e,!s&&!n&&!t&&!r&&this.isSimpleParamList(e.params)),this.strict&&e.id&&this.checkLValSimple(e.id,Xr),e.body=this.parseBlock(!1,void 0,n&&!s),e.expression=!1,this.adaptDirectivePrologue(e.body.body),this.labels=u}this.exitScope()};v.isSimpleParamList=function(e){for(var t=0,r=e;t<r.length;t+=1){var i=r[t];if(i.type!=="Identifier")return!1}return!0};v.checkParams=function(e,t){for(var r=Object.create(null),i=0,a=e.params;i<a.length;i+=1){var s=a[i];this.checkLValInnerPattern(s,Tt,t?null:r)}};v.parseExprList=function(e,t,r,i){for(var a=[],s=!0;!this.eat(e);){if(s)s=!1;else if(this.expect(o.comma),t&&this.afterTrailingComma(e))break;var n=void 0;r&&this.type===o.comma?n=null:this.type===o.ellipsis?(n=this.parseSpread(i),i&&this.type===o.comma&&i.trailingComma<0&&(i.trailingComma=this.start)):n=this.parseMaybeAssign(!1,i),a.push(n)}return a};v.checkUnreserved=function(e){var t=e.start,r=e.end,i=e.name;if(this.inGenerator&&i==="yield"&&this.raiseRecoverable(t,"Cannot use 'yield' as identifier inside a generator"),this.inAsync&&i==="await"&&this.raiseRecoverable(t,"Cannot use 'await' as identifier inside an async function"),!(this.currentThisScope().flags&Ke)&&i==="arguments"&&this.raiseRecoverable(t,"Cannot use 'arguments' in class field initializer"),this.inClassStaticBlock&&(i==="arguments"||i==="await")&&this.raise(t,"Cannot use "+i+" in class static initialization block"),this.keywords.test(i)&&this.raise(t,"Unexpected keyword '"+i+"'"),!(this.options.ecmaVersion<6&&this.input.slice(t,r).indexOf("\\")!==-1)){var a=this.strict?this.reservedWordsStrict:this.reservedWords;a.test(i)&&(!this.inAsync&&i==="await"&&this.raiseRecoverable(t,"Cannot use keyword 'await' outside an async function"),this.raiseRecoverable(t,"The keyword '"+i+"' is reserved"))}};v.parseIdent=function(e){var t=this.parseIdentNode();return this.next(!!e),this.finishNode(t,"Identifier"),e||(this.checkUnreserved(t),t.name==="await"&&!this.awaitIdentPos&&(this.awaitIdentPos=t.start)),t};v.parseIdentNode=function(){var e=this.startNode();return this.type===o.name?e.name=this.value:this.type.keyword?(e.name=this.type.keyword,(e.name==="class"||e.name==="function")&&(this.lastTokEnd!==this.lastTokStart+1||this.input.charCodeAt(this.lastTokStart)!==46)&&this.context.pop(),this.type=o.name):this.unexpected(),e};v.parsePrivateIdent=function(){var e=this.startNode();return this.type===o.privateId?e.name=this.value:this.unexpected(),this.next(),this.finishNode(e,"PrivateIdentifier"),this.options.checkPrivateFields&&(this.privateNameStack.length===0?this.raise(e.start,"Private field '#"+e.name+"' must be declared in an enclosing class"):this.privateNameStack[this.privateNameStack.length-1].used.push(e)),e};v.parseYield=function(e){this.yieldPos||(this.yieldPos=this.start);var t=this.startNode();return this.next(),this.type===o.semi||this.canInsertSemicolon()||this.type!==o.star&&!this.type.startsExpr?(t.delegate=!1,t.argument=null):(t.delegate=this.eat(o.star),t.argument=this.parseMaybeAssign(e)),this.finishNode(t,"YieldExpression")};v.parseAwait=function(e){this.awaitPos||(this.awaitPos=this.start);var t=this.startNode();return this.next(),t.argument=this.parseMaybeUnary(null,!0,!1,e),this.finishNode(t,"AwaitExpression")};var Me=$.prototype;Me.raise=function(e,t){var r=Tr(this.input,e);t+=" ("+r.line+":"+r.column+")",this.sourceFile&&(t+=" in "+this.sourceFile);var i=new SyntaxError(t);throw i.pos=e,i.loc=r,i.raisedAt=this.pos,i};Me.raiseRecoverable=Me.raise;Me.curPosition=function(){if(this.options.locations)return new $e(this.curLine,this.pos-this.lineStart)};var ue=$.prototype,hs=function(t){this.flags=t,this.var=[],this.lexical=[],this.functions=[]};ue.enterScope=function(e){this.scopeStack.push(new hs(e))};ue.exitScope=function(){this.scopeStack.pop()};ue.treatFunctionsAsVarInScope=function(e){return e.flags&Oe||!this.inModule&&e.flags&he};ue.declareName=function(e,t,r){var i=!1;if(t===ie){var a=this.currentScope();i=a.lexical.indexOf(e)>-1||a.functions.indexOf(e)>-1||a.var.indexOf(e)>-1,a.lexical.push(e),this.inModule&&a.flags&he&&delete this.undefinedExports[e]}else if(t===Rr){var s=this.currentScope();s.lexical.push(e)}else if(t===jr){var n=this.currentScope();this.treatFunctionsAsVar?i=n.lexical.indexOf(e)>-1:i=n.lexical.indexOf(e)>-1||n.var.indexOf(e)>-1,n.functions.push(e)}else for(var l=this.scopeStack.length-1;l>=0;--l){var u=this.scopeStack[l];if(u.lexical.indexOf(e)>-1&&!(u.flags&Er&&u.lexical[0]===e)||!this.treatFunctionsAsVarInScope(u)&&u.functions.indexOf(e)>-1){i=!0;break}if(u.var.push(e),this.inModule&&u.flags&he&&delete this.undefinedExports[e],u.flags&Ke)break}i&&this.raiseRecoverable(r,"Identifier '"+e+"' has already been declared")};ue.checkLocalExport=function(e){this.scopeStack[0].lexical.indexOf(e.name)===-1&&this.scopeStack[0].var.indexOf(e.name)===-1&&(this.undefinedExports[e.name]=e)};ue.currentScope=function(){return this.scopeStack[this.scopeStack.length-1]};ue.currentVarScope=function(){for(var e=this.scopeStack.length-1;;e--){var t=this.scopeStack[e];if(t.flags&(Ke|Te|fe))return t}};ue.currentThisScope=function(){for(var e=this.scopeStack.length-1;;e--){var t=this.scopeStack[e];if(t.flags&(Ke|Te|fe)&&!(t.flags&$t))return t}};var Je=function(t,r,i){this.type="",this.start=r,this.end=0,t.options.locations&&(this.loc=new Be(t,i)),t.options.directSourceFile&&(this.sourceFile=t.options.directSourceFile),t.options.ranges&&(this.range=[r,0])},Ze=$.prototype;Ze.startNode=function(){return new Je(this,this.start,this.startLoc)};Ze.startNodeAt=function(e,t){return new Je(this,e,t)};function Vr(e,t,r,i){return e.type=t,e.end=r,this.options.locations&&(e.loc.end=i),this.options.ranges&&(e.range[1]=r),e}Ze.finishNode=function(e,t){return Vr.call(this,e,t,this.lastTokEnd,this.lastTokEndLoc)};Ze.finishNodeAt=function(e,t,r,i){return Vr.call(this,e,t,r,i)};Ze.copyNode=function(e){var t=new Je(this,e.start,this.startLoc);for(var r in e)t[r]=e[r];return t};var Os="Berf Beria_Erfe Gara Garay Gukh Gurung_Khema Hrkt Katakana_Or_Hiragana Kawi Kirat_Rai Krai Nag_Mundari Nagm Ol_Onal Onao Sidetic Sidt Sunu Sunuwar Tai_Yo Tayo Todhri Todr Tolong_Siki Tols Tulu_Tigalari Tutg Unknown Zzzz",Nr="ASCII ASCII_Hex_Digit AHex Alphabetic Alpha Any Assigned Bidi_Control Bidi_C Bidi_Mirrored Bidi_M Case_Ignorable CI Cased Changes_When_Casefolded CWCF Changes_When_Casemapped CWCM Changes_When_Lowercased CWL Changes_When_NFKC_Casefolded CWKCF Changes_When_Titlecased CWT Changes_When_Uppercased CWU Dash Default_Ignorable_Code_Point DI Deprecated Dep Diacritic Dia Emoji Emoji_Component Emoji_Modifier Emoji_Modifier_Base Emoji_Presentation Extender Ext Grapheme_Base Gr_Base Grapheme_Extend Gr_Ext Hex_Digit Hex IDS_Binary_Operator IDSB IDS_Trinary_Operator IDST ID_Continue IDC ID_Start IDS Ideographic Ideo Join_Control Join_C Logical_Order_Exception LOE Lowercase Lower Math Noncharacter_Code_Point NChar Pattern_Syntax Pat_Syn Pattern_White_Space Pat_WS Quotation_Mark QMark Radical Regional_Indicator RI Sentence_Terminal STerm Soft_Dotted SD Terminal_Punctuation Term Unified_Ideograph UIdeo Uppercase Upper Variation_Selector VS White_Space space XID_Continue XIDC XID_Start XIDS",Yr=Nr+" Extended_Pictographic",zr=Yr,Mr=zr+" EBase EComp EMod EPres ExtPict",qr=Mr,fs=qr,ds={9:Nr,10:Yr,11:zr,12:Mr,13:qr,14:fs},ms="Basic_Emoji Emoji_Keycap_Sequence RGI_Emoji_Modifier_Sequence RGI_Emoji_Flag_Sequence RGI_Emoji_Tag_Sequence RGI_Emoji_ZWJ_Sequence RGI_Emoji",gs={9:"",10:"",11:"",12:"",13:"",14:ms},Ht="Cased_Letter LC Close_Punctuation Pe Connector_Punctuation Pc Control Cc cntrl Currency_Symbol Sc Dash_Punctuation Pd Decimal_Number Nd digit Enclosing_Mark Me Final_Punctuation Pf Format Cf Initial_Punctuation Pi Letter L Letter_Number Nl Line_Separator Zl Lowercase_Letter Ll Mark M Combining_Mark Math_Symbol Sm Modifier_Letter Lm Modifier_Symbol Sk Nonspacing_Mark Mn Number N Open_Punctuation Ps Other C Other_Letter Lo Other_Number No Other_Punctuation Po Other_Symbol So Paragraph_Separator Zp Private_Use Co Punctuation P punct Separator Z Space_Separator Zs Spacing_Mark Mc Surrogate Cs Symbol S Titlecase_Letter Lt Unassigned Cn Uppercase_Letter Lu",Gr="Adlam Adlm Ahom Anatolian_Hieroglyphs Hluw Arabic Arab Armenian Armn Avestan Avst Balinese Bali Bamum Bamu Bassa_Vah Bass Batak Batk Bengali Beng Bhaiksuki Bhks Bopomofo Bopo Brahmi Brah Braille Brai Buginese Bugi Buhid Buhd Canadian_Aboriginal Cans Carian Cari Caucasian_Albanian Aghb Chakma Cakm Cham Cham Cherokee Cher Common Zyyy Coptic Copt Qaac Cuneiform Xsux Cypriot Cprt Cyrillic Cyrl Deseret Dsrt Devanagari Deva Duployan Dupl Egyptian_Hieroglyphs Egyp Elbasan Elba Ethiopic Ethi Georgian Geor Glagolitic Glag Gothic Goth Grantha Gran Greek Grek Gujarati Gujr Gurmukhi Guru Han Hani Hangul Hang Hanunoo Hano Hatran Hatr Hebrew Hebr Hiragana Hira Imperial_Aramaic Armi Inherited Zinh Qaai Inscriptional_Pahlavi Phli Inscriptional_Parthian Prti Javanese Java Kaithi Kthi Kannada Knda Katakana Kana Kayah_Li Kali Kharoshthi Khar Khmer Khmr Khojki Khoj Khudawadi Sind Lao Laoo Latin Latn Lepcha Lepc Limbu Limb Linear_A Lina Linear_B Linb Lisu Lisu Lycian Lyci Lydian Lydi Mahajani Mahj Malayalam Mlym Mandaic Mand Manichaean Mani Marchen Marc Masaram_Gondi Gonm Meetei_Mayek Mtei Mende_Kikakui Mend Meroitic_Cursive Merc Meroitic_Hieroglyphs Mero Miao Plrd Modi Mongolian Mong Mro Mroo Multani Mult Myanmar Mymr Nabataean Nbat New_Tai_Lue Talu Newa Newa Nko Nkoo Nushu Nshu Ogham Ogam Ol_Chiki Olck Old_Hungarian Hung Old_Italic Ital Old_North_Arabian Narb Old_Permic Perm Old_Persian Xpeo Old_South_Arabian Sarb Old_Turkic Orkh Oriya Orya Osage Osge Osmanya Osma Pahawh_Hmong Hmng Palmyrene Palm Pau_Cin_Hau Pauc Phags_Pa Phag Phoenician Phnx Psalter_Pahlavi Phlp Rejang Rjng Runic Runr Samaritan Samr Saurashtra Saur Sharada Shrd Shavian Shaw Siddham Sidd SignWriting Sgnw Sinhala Sinh Sora_Sompeng Sora Soyombo Soyo Sundanese Sund Syloti_Nagri Sylo Syriac Syrc Tagalog Tglg Tagbanwa Tagb Tai_Le Tale Tai_Tham Lana Tai_Viet Tavt Takri Takr Tamil Taml Tangut Tang Telugu Telu Thaana Thaa Thai Thai Tibetan Tibt Tifinagh Tfng Tirhuta Tirh Ugaritic Ugar Vai Vaii Warang_Citi Wara Yi Yiii Zanabazar_Square Zanb",Wr=Gr+" Dogra Dogr Gunjala_Gondi Gong Hanifi_Rohingya Rohg Makasar Maka Medefaidrin Medf Old_Sogdian Sogo Sogdian Sogd",Dr=Wr+" Elymaic Elym Nandinagari Nand Nyiakeng_Puachue_Hmong Hmnp Wancho Wcho",Ur=Dr+" Chorasmian Chrs Diak Dives_Akuru Khitan_Small_Script Kits Yezi Yezidi",Br=Ur+" Cypro_Minoan Cpmn Old_Uyghur Ougr Tangsa Tnsa Toto Vithkuqi Vith",ys=Br+" "+Os,vs={9:Gr,10:Wr,11:Dr,12:Ur,13:Br,14:ys},Fr={};function bs(e){var t=Fr[e]={binary:se(ds[e]+" "+Ht),binaryOfStrings:se(gs[e]),nonBinary:{General_Category:se(Ht),Script:se(vs[e])}};t.nonBinary.Script_Extensions=t.nonBinary.Script,t.nonBinary.gc=t.nonBinary.General_Category,t.nonBinary.sc=t.nonBinary.Script,t.nonBinary.scx=t.nonBinary.Script_Extensions}for(var ht=0,Jt=[9,10,11,12,13,14];ht<Jt.length;ht+=1){var xs=Jt[ht];bs(xs)}var m=$.prototype,qe=function(t,r){this.parent=t,this.base=r||this};qe.prototype.separatedFrom=function(t){for(var r=this;r;r=r.parent)for(var i=t;i;i=i.parent)if(r.base===i.base&&r!==i)return!0;return!1};qe.prototype.sibling=function(){return new qe(this.parent,this.base)};var F=function(t){this.parser=t,this.validFlags="gim"+(t.options.ecmaVersion>=6?"uy":"")+(t.options.ecmaVersion>=9?"s":"")+(t.options.ecmaVersion>=13?"d":"")+(t.options.ecmaVersion>=15?"v":""),this.unicodeProperties=Fr[t.options.ecmaVersion>=14?14:t.options.ecmaVersion],this.source="",this.flags="",this.start=0,this.switchU=!1,this.switchV=!1,this.switchN=!1,this.pos=0,this.lastIntValue=0,this.lastStringValue="",this.lastAssertionIsQuantifiable=!1,this.numCapturingParens=0,this.maxBackReference=0,this.groupNames=Object.create(null),this.backReferenceNames=[],this.branchID=null};F.prototype.reset=function(t,r,i){var a=i.indexOf("v")!==-1,s=i.indexOf("u")!==-1;this.start=t|0,this.source=r+"",this.flags=i,a&&this.parser.options.ecmaVersion>=15?(this.switchU=!0,this.switchV=!0,this.switchN=!0):(this.switchU=s&&this.parser.options.ecmaVersion>=6,this.switchV=!1,this.switchN=s&&this.parser.options.ecmaVersion>=9)};F.prototype.raise=function(t){this.parser.raiseRecoverable(this.start,"Invalid regular expression: /"+this.source+"/: "+t)};F.prototype.at=function(t,r){r===void 0&&(r=!1);var i=this.source,a=i.length;if(t>=a)return-1;var s=i.charCodeAt(t);if(!(r||this.switchU)||s<=55295||s>=57344||t+1>=a)return s;var n=i.charCodeAt(t+1);return n>=56320&&n<=57343?(s<<10)+n-56613888:s};F.prototype.nextIndex=function(t,r){r===void 0&&(r=!1);var i=this.source,a=i.length;if(t>=a)return a;var s=i.charCodeAt(t),n;return!(r||this.switchU)||s<=55295||s>=57344||t+1>=a||(n=i.charCodeAt(t+1))<56320||n>57343?t+1:t+2};F.prototype.current=function(t){return t===void 0&&(t=!1),this.at(this.pos,t)};F.prototype.lookahead=function(t){return t===void 0&&(t=!1),this.at(this.nextIndex(this.pos,t),t)};F.prototype.advance=function(t){t===void 0&&(t=!1),this.pos=this.nextIndex(this.pos,t)};F.prototype.eat=function(t,r){return r===void 0&&(r=!1),this.current(r)===t?(this.advance(r),!0):!1};F.prototype.eatChars=function(t,r){r===void 0&&(r=!1);for(var i=this.pos,a=0,s=t;a<s.length;a+=1){var n=s[a],l=this.at(i,r);if(l===-1||l!==n)return!1;i=this.nextIndex(i,r)}return this.pos=i,!0};m.validateRegExpFlags=function(e){for(var t=e.validFlags,r=e.flags,i=!1,a=!1,s=0;s<r.length;s++){var n=r.charAt(s);t.indexOf(n)===-1&&this.raise(e.start,"Invalid regular expression flag"),r.indexOf(n,s+1)>-1&&this.raise(e.start,"Duplicate regular expression flag"),n==="u"&&(i=!0),n==="v"&&(a=!0)}this.options.ecmaVersion>=15&&i&&a&&this.raise(e.start,"Invalid regular expression flag")};function Ss(e){for(var t in e)return!0;return!1}m.validateRegExpPattern=function(e){this.regexp_pattern(e),!e.switchN&&this.options.ecmaVersion>=9&&Ss(e.groupNames)&&(e.switchN=!0,this.regexp_pattern(e))};m.regexp_pattern=function(e){e.pos=0,e.lastIntValue=0,e.lastStringValue="",e.lastAssertionIsQuantifiable=!1,e.numCapturingParens=0,e.maxBackReference=0,e.groupNames=Object.create(null),e.backReferenceNames.length=0,e.branchID=null,this.regexp_disjunction(e),e.pos!==e.source.length&&(e.eat(41)&&e.raise("Unmatched ')'"),(e.eat(93)||e.eat(125))&&e.raise("Lone quantifier brackets")),e.maxBackReference>e.numCapturingParens&&e.raise("Invalid escape");for(var t=0,r=e.backReferenceNames;t<r.length;t+=1){var i=r[t];e.groupNames[i]||e.raise("Invalid named capture referenced")}};m.regexp_disjunction=function(e){var t=this.options.ecmaVersion>=16;for(t&&(e.branchID=new qe(e.branchID,null)),this.regexp_alternative(e);e.eat(124);)t&&(e.branchID=e.branchID.sibling()),this.regexp_alternative(e);t&&(e.branchID=e.branchID.parent),this.regexp_eatQuantifier(e,!0)&&e.raise("Nothing to repeat"),e.eat(123)&&e.raise("Lone quantifier brackets")};m.regexp_alternative=function(e){for(;e.pos<e.source.length&&this.regexp_eatTerm(e););};m.regexp_eatTerm=function(e){return this.regexp_eatAssertion(e)?(e.lastAssertionIsQuantifiable&&this.regexp_eatQuantifier(e)&&e.switchU&&e.raise("Invalid quantifier"),!0):(e.switchU?this.regexp_eatAtom(e):this.regexp_eatExtendedAtom(e))?(this.regexp_eatQuantifier(e),!0):!1};m.regexp_eatAssertion=function(e){var t=e.pos;if(e.lastAssertionIsQuantifiable=!1,e.eat(94)||e.eat(36))return!0;if(e.eat(92)){if(e.eat(66)||e.eat(98))return!0;e.pos=t}if(e.eat(40)&&e.eat(63)){var r=!1;if(this.options.ecmaVersion>=9&&(r=e.eat(60)),e.eat(61)||e.eat(33))return this.regexp_disjunction(e),e.eat(41)||e.raise("Unterminated group"),e.lastAssertionIsQuantifiable=!r,!0}return e.pos=t,!1};m.regexp_eatQuantifier=function(e,t){return t===void 0&&(t=!1),this.regexp_eatQuantifierPrefix(e,t)?(e.eat(63),!0):!1};m.regexp_eatQuantifierPrefix=function(e,t){return e.eat(42)||e.eat(43)||e.eat(63)||this.regexp_eatBracedQuantifier(e,t)};m.regexp_eatBracedQuantifier=function(e,t){var r=e.pos;if(e.eat(123)){var i=0,a=-1;if(this.regexp_eatDecimalDigits(e)&&(i=e.lastIntValue,e.eat(44)&&this.regexp_eatDecimalDigits(e)&&(a=e.lastIntValue),e.eat(125)))return a!==-1&&a<i&&!t&&e.raise("numbers out of order in {} quantifier"),!0;e.switchU&&!t&&e.raise("Incomplete quantifier"),e.pos=r}return!1};m.regexp_eatAtom=function(e){return this.regexp_eatPatternCharacters(e)||e.eat(46)||this.regexp_eatReverseSolidusAtomEscape(e)||this.regexp_eatCharacterClass(e)||this.regexp_eatUncapturingGroup(e)||this.regexp_eatCapturingGroup(e)};m.regexp_eatReverseSolidusAtomEscape=function(e){var t=e.pos;if(e.eat(92)){if(this.regexp_eatAtomEscape(e))return!0;e.pos=t}return!1};m.regexp_eatUncapturingGroup=function(e){var t=e.pos;if(e.eat(40)){if(e.eat(63)){if(this.options.ecmaVersion>=16){var r=this.regexp_eatModifiers(e),i=e.eat(45);if(r||i){for(var a=0;a<r.length;a++){var s=r.charAt(a);r.indexOf(s,a+1)>-1&&e.raise("Duplicate regular expression modifiers")}if(i){var n=this.regexp_eatModifiers(e);!r&&!n&&e.current()===58&&e.raise("Invalid regular expression modifiers");for(var l=0;l<n.length;l++){var u=n.charAt(l);(n.indexOf(u,l+1)>-1||r.indexOf(u)>-1)&&e.raise("Duplicate regular expression modifiers")}}}}if(e.eat(58)){if(this.regexp_disjunction(e),e.eat(41))return!0;e.raise("Unterminated group")}}e.pos=t}return!1};m.regexp_eatCapturingGroup=function(e){if(e.eat(40)){if(this.options.ecmaVersion>=9?this.regexp_groupSpecifier(e):e.current()===63&&e.raise("Invalid group"),this.regexp_disjunction(e),e.eat(41))return e.numCapturingParens+=1,!0;e.raise("Unterminated group")}return!1};m.regexp_eatModifiers=function(e){for(var t="",r=0;(r=e.current())!==-1&&ks(r);)t+=te(r),e.advance();return t};function ks(e){return e===105||e===109||e===115}m.regexp_eatExtendedAtom=function(e){return e.eat(46)||this.regexp_eatReverseSolidusAtomEscape(e)||this.regexp_eatCharacterClass(e)||this.regexp_eatUncapturingGroup(e)||this.regexp_eatCapturingGroup(e)||this.regexp_eatInvalidBracedQuantifier(e)||this.regexp_eatExtendedPatternCharacter(e)};m.regexp_eatInvalidBracedQuantifier=function(e){return this.regexp_eatBracedQuantifier(e,!0)&&e.raise("Nothing to repeat"),!1};m.regexp_eatSyntaxCharacter=function(e){var t=e.current();return Kr(t)?(e.lastIntValue=t,e.advance(),!0):!1};function Kr(e){return e===36||e>=40&&e<=43||e===46||e===63||e>=91&&e<=94||e>=123&&e<=125}m.regexp_eatPatternCharacters=function(e){for(var t=e.pos,r=0;(r=e.current())!==-1&&!Kr(r);)e.advance();return e.pos!==t};m.regexp_eatExtendedPatternCharacter=function(e){var t=e.current();return t!==-1&&t!==36&&!(t>=40&&t<=43)&&t!==46&&t!==63&&t!==91&&t!==94&&t!==124?(e.advance(),!0):!1};m.regexp_groupSpecifier=function(e){if(e.eat(63)){this.regexp_eatGroupName(e)||e.raise("Invalid group");var t=this.options.ecmaVersion>=16,r=e.groupNames[e.lastStringValue];if(r)if(t)for(var i=0,a=r;i<a.length;i+=1){var s=a[i];s.separatedFrom(e.branchID)||e.raise("Duplicate capture group name")}else e.raise("Duplicate capture group name");t?(r||(e.groupNames[e.lastStringValue]=[])).push(e.branchID):e.groupNames[e.lastStringValue]=!0}};m.regexp_eatGroupName=function(e){if(e.lastStringValue="",e.eat(60)){if(this.regexp_eatRegExpIdentifierName(e)&&e.eat(62))return!0;e.raise("Invalid capture group name")}return!1};m.regexp_eatRegExpIdentifierName=function(e){if(e.lastStringValue="",this.regexp_eatRegExpIdentifierStart(e)){for(e.lastStringValue+=te(e.lastIntValue);this.regexp_eatRegExpIdentifierPart(e);)e.lastStringValue+=te(e.lastIntValue);return!0}return!1};m.regexp_eatRegExpIdentifierStart=function(e){var t=e.pos,r=this.options.ecmaVersion>=11,i=e.current(r);return e.advance(r),i===92&&this.regexp_eatRegExpUnicodeEscapeSequence(e,r)&&(i=e.lastIntValue),Qs(i)?(e.lastIntValue=i,!0):(e.pos=t,!1)};function Qs(e){return U(e,!0)||e===36||e===95}m.regexp_eatRegExpIdentifierPart=function(e){var t=e.pos,r=this.options.ecmaVersion>=11,i=e.current(r);return e.advance(r),i===92&&this.regexp_eatRegExpUnicodeEscapeSequence(e,r)&&(i=e.lastIntValue),ws(i)?(e.lastIntValue=i,!0):(e.pos=t,!1)};function ws(e){return le(e,!0)||e===36||e===95||e===8204||e===8205}m.regexp_eatAtomEscape=function(e){return this.regexp_eatBackReference(e)||this.regexp_eatCharacterClassEscape(e)||this.regexp_eatCharacterEscape(e)||e.switchN&&this.regexp_eatKGroupName(e)?!0:(e.switchU&&(e.current()===99&&e.raise("Invalid unicode escape"),e.raise("Invalid escape")),!1)};m.regexp_eatBackReference=function(e){var t=e.pos;if(this.regexp_eatDecimalEscape(e)){var r=e.lastIntValue;if(e.switchU)return r>e.maxBackReference&&(e.maxBackReference=r),!0;if(r<=e.numCapturingParens)return!0;e.pos=t}return!1};m.regexp_eatKGroupName=function(e){if(e.eat(107)){if(this.regexp_eatGroupName(e))return e.backReferenceNames.push(e.lastStringValue),!0;e.raise("Invalid named reference")}return!1};m.regexp_eatCharacterEscape=function(e){return this.regexp_eatControlEscape(e)||this.regexp_eatCControlLetter(e)||this.regexp_eatZero(e)||this.regexp_eatHexEscapeSequence(e)||this.regexp_eatRegExpUnicodeEscapeSequence(e,!1)||!e.switchU&&this.regexp_eatLegacyOctalEscapeSequence(e)||this.regexp_eatIdentityEscape(e)};m.regexp_eatCControlLetter=function(e){var t=e.pos;if(e.eat(99)){if(this.regexp_eatControlLetter(e))return!0;e.pos=t}return!1};m.regexp_eatZero=function(e){return e.current()===48&&!et(e.lookahead())?(e.lastIntValue=0,e.advance(),!0):!1};m.regexp_eatControlEscape=function(e){var t=e.current();return t===116?(e.lastIntValue=9,e.advance(),!0):t===110?(e.lastIntValue=10,e.advance(),!0):t===118?(e.lastIntValue=11,e.advance(),!0):t===102?(e.lastIntValue=12,e.advance(),!0):t===114?(e.lastIntValue=13,e.advance(),!0):!1};m.regexp_eatControlLetter=function(e){var t=e.current();return Hr(t)?(e.lastIntValue=t%32,e.advance(),!0):!1};function Hr(e){return e>=65&&e<=90||e>=97&&e<=122}m.regexp_eatRegExpUnicodeEscapeSequence=function(e,t){t===void 0&&(t=!1);var r=e.pos,i=t||e.switchU;if(e.eat(117)){if(this.regexp_eatFixedHexDigits(e,4)){var a=e.lastIntValue;if(i&&a>=55296&&a<=56319){var s=e.pos;if(e.eat(92)&&e.eat(117)&&this.regexp_eatFixedHexDigits(e,4)){var n=e.lastIntValue;if(n>=56320&&n<=57343)return e.lastIntValue=(a-55296)*1024+(n-56320)+65536,!0}e.pos=s,e.lastIntValue=a}return!0}if(i&&e.eat(123)&&this.regexp_eatHexDigits(e)&&e.eat(125)&&Ps(e.lastIntValue))return!0;i&&e.raise("Invalid unicode escape"),e.pos=r}return!1};function Ps(e){return e>=0&&e<=1114111}m.regexp_eatIdentityEscape=function(e){if(e.switchU)return this.regexp_eatSyntaxCharacter(e)?!0:e.eat(47)?(e.lastIntValue=47,!0):!1;var t=e.current();return t!==99&&(!e.switchN||t!==107)?(e.lastIntValue=t,e.advance(),!0):!1};m.regexp_eatDecimalEscape=function(e){e.lastIntValue=0;var t=e.current();if(t>=49&&t<=57){do e.lastIntValue=10*e.lastIntValue+(t-48),e.advance();while((t=e.current())>=48&&t<=57);return!0}return!1};var Jr=0,re=1,N=2;m.regexp_eatCharacterClassEscape=function(e){var t=e.current();if($s(t))return e.lastIntValue=-1,e.advance(),re;var r=!1;if(e.switchU&&this.options.ecmaVersion>=9&&((r=t===80)||t===112)){e.lastIntValue=-1,e.advance();var i;if(e.eat(123)&&(i=this.regexp_eatUnicodePropertyValueExpression(e))&&e.eat(125))return r&&i===N&&e.raise("Invalid property name"),i;e.raise("Invalid property name")}return Jr};function $s(e){return e===100||e===68||e===115||e===83||e===119||e===87}m.regexp_eatUnicodePropertyValueExpression=function(e){var t=e.pos;if(this.regexp_eatUnicodePropertyName(e)&&e.eat(61)){var r=e.lastStringValue;if(this.regexp_eatUnicodePropertyValue(e)){var i=e.lastStringValue;return this.regexp_validateUnicodePropertyNameAndValue(e,r,i),re}}if(e.pos=t,this.regexp_eatLoneUnicodePropertyNameOrValue(e)){var a=e.lastStringValue;return this.regexp_validateUnicodePropertyNameOrValue(e,a)}return Jr};m.regexp_validateUnicodePropertyNameAndValue=function(e,t,r){ve(e.unicodeProperties.nonBinary,t)||e.raise("Invalid property name"),e.unicodeProperties.nonBinary[t].test(r)||e.raise("Invalid property value")};m.regexp_validateUnicodePropertyNameOrValue=function(e,t){if(e.unicodeProperties.binary.test(t))return re;if(e.switchV&&e.unicodeProperties.binaryOfStrings.test(t))return N;e.raise("Invalid property name")};m.regexp_eatUnicodePropertyName=function(e){var t=0;for(e.lastStringValue="";ei(t=e.current());)e.lastStringValue+=te(t),e.advance();return e.lastStringValue!==""};function ei(e){return Hr(e)||e===95}m.regexp_eatUnicodePropertyValue=function(e){var t=0;for(e.lastStringValue="";_s(t=e.current());)e.lastStringValue+=te(t),e.advance();return e.lastStringValue!==""};function _s(e){return ei(e)||et(e)}m.regexp_eatLoneUnicodePropertyNameOrValue=function(e){return this.regexp_eatUnicodePropertyValue(e)};m.regexp_eatCharacterClass=function(e){if(e.eat(91)){var t=e.eat(94),r=this.regexp_classContents(e);return e.eat(93)||e.raise("Unterminated character class"),t&&r===N&&e.raise("Negated character class may contain strings"),!0}return!1};m.regexp_classContents=function(e){return e.current()===93?re:e.switchV?this.regexp_classSetExpression(e):(this.regexp_nonEmptyClassRanges(e),re)};m.regexp_nonEmptyClassRanges=function(e){for(;this.regexp_eatClassAtom(e);){var t=e.lastIntValue;if(e.eat(45)&&this.regexp_eatClassAtom(e)){var r=e.lastIntValue;e.switchU&&(t===-1||r===-1)&&e.raise("Invalid character class"),t!==-1&&r!==-1&&t>r&&e.raise("Range out of order in character class")}}};m.regexp_eatClassAtom=function(e){var t=e.pos;if(e.eat(92)){if(this.regexp_eatClassEscape(e))return!0;if(e.switchU){var r=e.current();(r===99||ii(r))&&e.raise("Invalid class escape"),e.raise("Invalid escape")}e.pos=t}var i=e.current();return i!==93?(e.lastIntValue=i,e.advance(),!0):!1};m.regexp_eatClassEscape=function(e){var t=e.pos;if(e.eat(98))return e.lastIntValue=8,!0;if(e.switchU&&e.eat(45))return e.lastIntValue=45,!0;if(!e.switchU&&e.eat(99)){if(this.regexp_eatClassControlLetter(e))return!0;e.pos=t}return this.regexp_eatCharacterClassEscape(e)||this.regexp_eatCharacterEscape(e)};m.regexp_classSetExpression=function(e){var t=re,r;if(!this.regexp_eatClassSetRange(e))if(r=this.regexp_eatClassSetOperand(e)){r===N&&(t=N);for(var i=e.pos;e.eatChars([38,38]);){if(e.current()!==38&&(r=this.regexp_eatClassSetOperand(e))){r!==N&&(t=re);continue}e.raise("Invalid character in character class")}if(i!==e.pos)return t;for(;e.eatChars([45,45]);)this.regexp_eatClassSetOperand(e)||e.raise("Invalid character in character class");if(i!==e.pos)return t}else e.raise("Invalid character in character class");for(;;)if(!this.regexp_eatClassSetRange(e)){if(r=this.regexp_eatClassSetOperand(e),!r)return t;r===N&&(t=N)}};m.regexp_eatClassSetRange=function(e){var t=e.pos;if(this.regexp_eatClassSetCharacter(e)){var r=e.lastIntValue;if(e.eat(45)&&this.regexp_eatClassSetCharacter(e)){var i=e.lastIntValue;return r!==-1&&i!==-1&&r>i&&e.raise("Range out of order in character class"),!0}e.pos=t}return!1};m.regexp_eatClassSetOperand=function(e){return this.regexp_eatClassSetCharacter(e)?re:this.regexp_eatClassStringDisjunction(e)||this.regexp_eatNestedClass(e)};m.regexp_eatNestedClass=function(e){var t=e.pos;if(e.eat(91)){var r=e.eat(94),i=this.regexp_classContents(e);if(e.eat(93))return r&&i===N&&e.raise("Negated character class may contain strings"),i;e.pos=t}if(e.eat(92)){var a=this.regexp_eatCharacterClassEscape(e);if(a)return a;e.pos=t}return null};m.regexp_eatClassStringDisjunction=function(e){var t=e.pos;if(e.eatChars([92,113])){if(e.eat(123)){var r=this.regexp_classStringDisjunctionContents(e);if(e.eat(125))return r}else e.raise("Invalid escape");e.pos=t}return null};m.regexp_classStringDisjunctionContents=function(e){for(var t=this.regexp_classString(e);e.eat(124);)this.regexp_classString(e)===N&&(t=N);return t};m.regexp_classString=function(e){for(var t=0;this.regexp_eatClassSetCharacter(e);)t++;return t===1?re:N};m.regexp_eatClassSetCharacter=function(e){var t=e.pos;if(e.eat(92))return this.regexp_eatCharacterEscape(e)||this.regexp_eatClassSetReservedPunctuator(e)?!0:e.eat(98)?(e.lastIntValue=8,!0):(e.pos=t,!1);var r=e.current();return r<0||r===e.lookahead()&&Ts(r)||Zs(r)?!1:(e.advance(),e.lastIntValue=r,!0)};function Ts(e){return e===33||e>=35&&e<=38||e>=42&&e<=44||e===46||e>=58&&e<=64||e===94||e===96||e===126}function Zs(e){return e===40||e===41||e===45||e===47||e>=91&&e<=93||e>=123&&e<=125}m.regexp_eatClassSetReservedPunctuator=function(e){var t=e.current();return Es(t)?(e.lastIntValue=t,e.advance(),!0):!1};function Es(e){return e===33||e===35||e===37||e===38||e===44||e===45||e>=58&&e<=62||e===64||e===96||e===126}m.regexp_eatClassControlLetter=function(e){var t=e.current();return et(t)||t===95?(e.lastIntValue=t%32,e.advance(),!0):!1};m.regexp_eatHexEscapeSequence=function(e){var t=e.pos;if(e.eat(120)){if(this.regexp_eatFixedHexDigits(e,2))return!0;e.switchU&&e.raise("Invalid escape"),e.pos=t}return!1};m.regexp_eatDecimalDigits=function(e){var t=e.pos,r=0;for(e.lastIntValue=0;et(r=e.current());)e.lastIntValue=10*e.lastIntValue+(r-48),e.advance();return e.pos!==t};function et(e){return e>=48&&e<=57}m.regexp_eatHexDigits=function(e){var t=e.pos,r=0;for(e.lastIntValue=0;ti(r=e.current());)e.lastIntValue=16*e.lastIntValue+ri(r),e.advance();return e.pos!==t};function ti(e){return e>=48&&e<=57||e>=65&&e<=70||e>=97&&e<=102}function ri(e){return e>=65&&e<=70?10+(e-65):e>=97&&e<=102?10+(e-97):e-48}m.regexp_eatLegacyOctalEscapeSequence=function(e){if(this.regexp_eatOctalDigit(e)){var t=e.lastIntValue;if(this.regexp_eatOctalDigit(e)){var r=e.lastIntValue;t<=3&&this.regexp_eatOctalDigit(e)?e.lastIntValue=t*64+r*8+e.lastIntValue:e.lastIntValue=t*8+r}else e.lastIntValue=t;return!0}return!1};m.regexp_eatOctalDigit=function(e){var t=e.current();return ii(t)?(e.lastIntValue=t-48,e.advance(),!0):(e.lastIntValue=0,!1)};function ii(e){return e>=48&&e<=55}m.regexp_eatFixedHexDigits=function(e,t){var r=e.pos;e.lastIntValue=0;for(var i=0;i<t;++i){var a=e.current();if(!ti(a))return e.pos=r,!1;e.lastIntValue=16*e.lastIntValue+ri(a),e.advance()}return!0};var Et=function(t){this.type=t.type,this.value=t.value,this.start=t.start,this.end=t.end,t.options.locations&&(this.loc=new Be(t,t.startLoc,t.endLoc)),t.options.ranges&&(this.range=[t.start,t.end])},b=$.prototype;b.next=function(e){!e&&this.type.keyword&&this.containsEsc&&this.raiseRecoverable(this.start,"Escape sequence in keyword "+this.type.keyword),this.options.onToken&&this.options.onToken(new Et(this)),this.lastTokEnd=this.end,this.lastTokStart=this.start,this.lastTokEndLoc=this.endLoc,this.lastTokStartLoc=this.startLoc,this.nextToken()};b.getToken=function(){return this.next(),new Et(this)};typeof Symbol<"u"&&(b[Symbol.iterator]=function(){var e=this;return{next:function(){var t=e.getToken();return{done:t.type===o.eof,value:t}}}});b.nextToken=function(){var e=this.curContext();if((!e||!e.preserveSpace)&&this.skipSpace(),this.start=this.pos,this.options.locations&&(this.startLoc=this.curPosition()),this.pos>=this.input.length)return this.finishToken(o.eof);if(e.override)return e.override(this);this.readToken(this.fullCharCodeAtPos())};b.readToken=function(e){return U(e,this.options.ecmaVersion>=6)||e===92?this.readWord():this.getTokenFromCode(e)};b.fullCharCodeAt=function(e){var t=this.input.charCodeAt(e);if(t<=55295||t>=56320)return t;var r=this.input.charCodeAt(e+1);return r<=56319||r>=57344?t:(t<<10)+r-56613888};b.fullCharCodeAtPos=function(){return this.fullCharCodeAt(this.pos)};b.skipBlockComment=function(){var e=this.options.onComment&&this.curPosition(),t=this.pos,r=this.input.indexOf("*/",this.pos+=2);if(r===-1&&this.raise(this.pos-2,"Unterminated comment"),this.pos=r+2,this.options.locations)for(var i=void 0,a=t;(i=Pr(this.input,a,this.pos))>-1;)++this.curLine,a=this.lineStart=i;this.options.onComment&&this.options.onComment(!0,this.input.slice(t+2,r),t,this.pos,e,this.curPosition())};b.skipLineComment=function(e){for(var t=this.pos,r=this.options.onComment&&this.curPosition(),i=this.input.charCodeAt(this.pos+=e);this.pos<this.input.length&&!ye(i);)i=this.input.charCodeAt(++this.pos);this.options.onComment&&this.options.onComment(!1,this.input.slice(t+e,this.pos),t,this.pos,r,this.curPosition())};b.skipSpace=function(){e:for(;this.pos<this.input.length;){var e=this.input.charCodeAt(this.pos);switch(e){case 32:case 160:++this.pos;break;case 13:this.input.charCodeAt(this.pos+1)===10&&++this.pos;case 10:case 8232:case 8233:++this.pos,this.options.locations&&(++this.curLine,this.lineStart=this.pos);break;case 47:switch(this.input.charCodeAt(this.pos+1)){case 42:this.skipBlockComment();break;case 47:this.skipLineComment(2);break;default:break e}break;default:if(e>8&&e<14||e>=5760&&$r.test(String.fromCharCode(e)))++this.pos;else break e}}};b.finishToken=function(e,t){this.end=this.pos,this.options.locations&&(this.endLoc=this.curPosition());var r=this.type;this.type=e,this.value=t,this.updateContext(r)};b.readToken_dot=function(){var e=this.input.charCodeAt(this.pos+1);if(e>=48&&e<=57)return this.readNumber(!0);var t=this.input.charCodeAt(this.pos+2);return this.options.ecmaVersion>=6&&e===46&&t===46?(this.pos+=3,this.finishToken(o.ellipsis)):(++this.pos,this.finishToken(o.dot))};b.readToken_slash=function(){var e=this.input.charCodeAt(this.pos+1);return this.exprAllowed?(++this.pos,this.readRegexp()):e===61?this.finishOp(o.assign,2):this.finishOp(o.slash,1)};b.readToken_mult_modulo_exp=function(e){var t=this.input.charCodeAt(this.pos+1),r=1,i=e===42?o.star:o.modulo;return this.options.ecmaVersion>=7&&e===42&&t===42&&(++r,i=o.starstar,t=this.input.charCodeAt(this.pos+2)),t===61?this.finishOp(o.assign,r+1):this.finishOp(i,r)};b.readToken_pipe_amp=function(e){var t=this.input.charCodeAt(this.pos+1);if(t===e){if(this.options.ecmaVersion>=12){var r=this.input.charCodeAt(this.pos+2);if(r===61)return this.finishOp(o.assign,3)}return this.finishOp(e===124?o.logicalOR:o.logicalAND,2)}return t===61?this.finishOp(o.assign,2):this.finishOp(e===124?o.bitwiseOR:o.bitwiseAND,1)};b.readToken_caret=function(){var e=this.input.charCodeAt(this.pos+1);return e===61?this.finishOp(o.assign,2):this.finishOp(o.bitwiseXOR,1)};b.readToken_plus_min=function(e){var t=this.input.charCodeAt(this.pos+1);return t===e?t===45&&!this.inModule&&this.input.charCodeAt(this.pos+2)===62&&(this.lastTokEnd===0||R.test(this.input.slice(this.lastTokEnd,this.pos)))?(this.skipLineComment(3),this.skipSpace(),this.nextToken()):this.finishOp(o.incDec,2):t===61?this.finishOp(o.assign,2):this.finishOp(o.plusMin,1)};b.readToken_lt_gt=function(e){var t=this.input.charCodeAt(this.pos+1),r=1;return t===e?(r=e===62&&this.input.charCodeAt(this.pos+2)===62?3:2,this.input.charCodeAt(this.pos+r)===61?this.finishOp(o.assign,r+1):this.finishOp(o.bitShift,r)):t===33&&e===60&&!this.inModule&&this.input.charCodeAt(this.pos+2)===45&&this.input.charCodeAt(this.pos+3)===45?(this.skipLineComment(4),this.skipSpace(),this.nextToken()):(t===61&&(r=2),this.finishOp(o.relational,r))};b.readToken_eq_excl=function(e){var t=this.input.charCodeAt(this.pos+1);return t===61?this.finishOp(o.equality,this.input.charCodeAt(this.pos+2)===61?3:2):e===61&&t===62&&this.options.ecmaVersion>=6?(this.pos+=2,this.finishToken(o.arrow)):this.finishOp(e===61?o.eq:o.prefix,1)};b.readToken_question=function(){var e=this.options.ecmaVersion;if(e>=11){var t=this.input.charCodeAt(this.pos+1);if(t===46){var r=this.input.charCodeAt(this.pos+2);if(r<48||r>57)return this.finishOp(o.questionDot,2)}if(t===63){if(e>=12){var i=this.input.charCodeAt(this.pos+2);if(i===61)return this.finishOp(o.assign,3)}return this.finishOp(o.coalesce,2)}}return this.finishOp(o.question,1)};b.readToken_numberSign=function(){var e=this.options.ecmaVersion,t=35;if(e>=13&&(++this.pos,t=this.fullCharCodeAtPos(),U(t,!0)||t===92))return this.finishToken(o.privateId,this.readWord1());this.raise(this.pos,"Unexpected character '"+te(t)+"'")};b.getTokenFromCode=function(e){switch(e){case 46:return this.readToken_dot();case 40:return++this.pos,this.finishToken(o.parenL);case 41:return++this.pos,this.finishToken(o.parenR);case 59:return++this.pos,this.finishToken(o.semi);case 44:return++this.pos,this.finishToken(o.comma);case 91:return++this.pos,this.finishToken(o.bracketL);case 93:return++this.pos,this.finishToken(o.bracketR);case 123:return++this.pos,this.finishToken(o.braceL);case 125:return++this.pos,this.finishToken(o.braceR);case 58:return++this.pos,this.finishToken(o.colon);case 96:if(this.options.ecmaVersion<6)break;return++this.pos,this.finishToken(o.backQuote);case 48:var t=this.input.charCodeAt(this.pos+1);if(t===120||t===88)return this.readRadixNumber(16);if(this.options.ecmaVersion>=6){if(t===111||t===79)return this.readRadixNumber(8);if(t===98||t===66)return this.readRadixNumber(2)}case 49:case 50:case 51:case 52:case 53:case 54:case 55:case 56:case 57:return this.readNumber(!1);case 34:case 39:return this.readString(e);case 47:return this.readToken_slash();case 37:case 42:return this.readToken_mult_modulo_exp(e);case 124:case 38:return this.readToken_pipe_amp(e);case 94:return this.readToken_caret();case 43:case 45:return this.readToken_plus_min(e);case 60:case 62:return this.readToken_lt_gt(e);case 61:case 33:return this.readToken_eq_excl(e);case 63:return this.readToken_question();case 126:return this.finishOp(o.prefix,1);case 35:return this.readToken_numberSign()}this.raise(this.pos,"Unexpected character '"+te(e)+"'")};b.finishOp=function(e,t){var r=this.input.slice(this.pos,this.pos+t);return this.pos+=t,this.finishToken(e,r)};b.readRegexp=function(){for(var e,t,r=this.pos;;){this.pos>=this.input.length&&this.raise(r,"Unterminated regular expression");var i=this.input.charAt(this.pos);if(R.test(i)&&this.raise(r,"Unterminated regular expression"),e)e=!1;else{if(i==="[")t=!0;else if(i==="]"&&t)t=!1;else if(i==="/"&&!t)break;e=i==="\\"}++this.pos}var a=this.input.slice(r,this.pos);++this.pos;var s=this.pos,n=this.readWord1();this.containsEsc&&this.unexpected(s);var l=this.regexpState||(this.regexpState=new F(this));l.reset(r,a,n),this.validateRegExpFlags(l),this.validateRegExpPattern(l);var u=null;try{u=new RegExp(a,n)}catch{}return this.finishToken(o.regexp,{pattern:a,flags:n,value:u})};b.readInt=function(e,t,r){for(var i=this.options.ecmaVersion>=12&&t===void 0,a=r&&this.input.charCodeAt(this.pos)===48,s=this.pos,n=0,l=0,u=0,c=t??1/0;u<c;++u,++this.pos){var p=this.input.charCodeAt(this.pos),h=void 0;if(i&&p===95){a&&this.raiseRecoverable(this.pos,"Numeric separator is not allowed in legacy octal numeric literals"),l===95&&this.raiseRecoverable(this.pos,"Numeric separator must be exactly one underscore"),u===0&&this.raiseRecoverable(this.pos,"Numeric separator is not allowed at the first of digits"),l=p;continue}if(p>=97?h=p-97+10:p>=65?h=p-65+10:p>=48&&p<=57?h=p-48:h=1/0,h>=e)break;l=p,n=n*e+h}return i&&l===95&&this.raiseRecoverable(this.pos-1,"Numeric separator is not allowed at the last of digits"),this.pos===s||t!=null&&this.pos-s!==t?null:n};function As(e,t){return t?parseInt(e,8):parseFloat(e.replace(/_/g,""))}function ai(e){return typeof BigInt!="function"?null:BigInt(e.replace(/_/g,""))}b.readRadixNumber=function(e){var t=this.pos;this.pos+=2;var r=this.readInt(e);return r==null&&this.raise(this.start+2,"Expected number in radix "+e),this.options.ecmaVersion>=11&&this.input.charCodeAt(this.pos)===110?(r=ai(this.input.slice(t,this.pos)),++this.pos):U(this.fullCharCodeAtPos())&&this.raise(this.pos,"Identifier directly after number"),this.finishToken(o.num,r)};b.readNumber=function(e){var t=this.pos;!e&&this.readInt(10,void 0,!0)===null&&this.raise(t,"Invalid number");var r=this.pos-t>=2&&this.input.charCodeAt(t)===48;r&&this.strict&&this.raise(t,"Invalid number");var i=this.input.charCodeAt(this.pos);if(!r&&!e&&this.options.ecmaVersion>=11&&i===110){var a=ai(this.input.slice(t,this.pos));return++this.pos,U(this.fullCharCodeAtPos())&&this.raise(this.pos,"Identifier directly after number"),this.finishToken(o.num,a)}r&&/[89]/.test(this.input.slice(t,this.pos))&&(r=!1),i===46&&!r&&(++this.pos,this.readInt(10),i=this.input.charCodeAt(this.pos)),(i===69||i===101)&&!r&&(i=this.input.charCodeAt(++this.pos),(i===43||i===45)&&++this.pos,this.readInt(10)===null&&this.raise(t,"Invalid number")),U(this.fullCharCodeAtPos())&&this.raise(this.pos,"Identifier directly after number");var s=As(this.input.slice(t,this.pos),r);return this.finishToken(o.num,s)};b.readCodePoint=function(){var e=this.input.charCodeAt(this.pos),t;if(e===123){this.options.ecmaVersion<6&&this.unexpected();var r=++this.pos;t=this.readHexChar(this.input.indexOf("}",this.pos)-this.pos),++this.pos,t>1114111&&this.invalidStringToken(r,"Code point out of bounds")}else t=this.readHexChar(4);return t};b.readString=function(e){for(var t="",r=++this.pos;;){this.pos>=this.input.length&&this.raise(this.start,"Unterminated string constant");var i=this.input.charCodeAt(this.pos);if(i===e)break;i===92?(t+=this.input.slice(r,this.pos),t+=this.readEscapedChar(!1),r=this.pos):i===8232||i===8233?(this.options.ecmaVersion<10&&this.raise(this.start,"Unterminated string constant"),++this.pos,this.options.locations&&(this.curLine++,this.lineStart=this.pos)):(ye(i)&&this.raise(this.start,"Unterminated string constant"),++this.pos)}return t+=this.input.slice(r,this.pos++),this.finishToken(o.string,t)};var si={};b.tryReadTemplateToken=function(){this.inTemplateElement=!0;try{this.readTmplToken()}catch(e){if(e===si)this.readInvalidTemplateToken();else throw e}this.inTemplateElement=!1};b.invalidStringToken=function(e,t){if(this.inTemplateElement&&this.options.ecmaVersion>=9)throw si;this.raise(e,t)};b.readTmplToken=function(){for(var e="",t=this.pos;;){this.pos>=this.input.length&&this.raise(this.start,"Unterminated template");var r=this.input.charCodeAt(this.pos);if(r===96||r===36&&this.input.charCodeAt(this.pos+1)===123)return this.pos===this.start&&(this.type===o.template||this.type===o.invalidTemplate)?r===36?(this.pos+=2,this.finishToken(o.dollarBraceL)):(++this.pos,this.finishToken(o.backQuote)):(e+=this.input.slice(t,this.pos),this.finishToken(o.template,e));if(r===92)e+=this.input.slice(t,this.pos),e+=this.readEscapedChar(!0),t=this.pos;else if(ye(r)){switch(e+=this.input.slice(t,this.pos),++this.pos,r){case 13:this.input.charCodeAt(this.pos)===10&&++this.pos;case 10:e+=`
`;break;default:e+=String.fromCharCode(r);break}this.options.locations&&(++this.curLine,this.lineStart=this.pos),t=this.pos}else++this.pos}};b.readInvalidTemplateToken=function(){for(;this.pos<this.input.length;this.pos++)switch(this.input[this.pos]){case"\\":++this.pos;break;case"$":if(this.input[this.pos+1]!=="{")break;case"`":return this.finishToken(o.invalidTemplate,this.input.slice(this.start,this.pos));case"\r":this.input[this.pos+1]===`
`&&++this.pos;case`
`:case"\u2028":case"\u2029":++this.curLine,this.lineStart=this.pos+1;break}this.raise(this.start,"Unterminated template")};b.readEscapedChar=function(e){var t=this.input.charCodeAt(++this.pos);switch(++this.pos,t){case 110:return`
`;case 114:return"\r";case 120:return String.fromCharCode(this.readHexChar(2));case 117:return te(this.readCodePoint());case 116:return"	";case 98:return"\b";case 118:return"\v";case 102:return"\f";case 13:this.input.charCodeAt(this.pos)===10&&++this.pos;case 10:return this.options.locations&&(this.lineStart=this.pos,++this.curLine),"";case 56:case 57:if(this.strict&&this.invalidStringToken(this.pos-1,"Invalid escape sequence"),e){var r=this.pos-1;this.invalidStringToken(r,"Invalid escape sequence in template string")}default:if(t>=48&&t<=55){var i=this.input.substr(this.pos-1,3).match(/^[0-7]+/)[0],a=parseInt(i,8);return a>255&&(i=i.slice(0,-1),a=parseInt(i,8)),this.pos+=i.length-1,t=this.input.charCodeAt(this.pos),(i!=="0"||t===56||t===57)&&(this.strict||e)&&this.invalidStringToken(this.pos-1-i.length,e?"Octal literal in template string":"Octal literal in strict mode"),String.fromCharCode(a)}return ye(t)?(this.options.locations&&(this.lineStart=this.pos,++this.curLine),""):String.fromCharCode(t)}};b.readHexChar=function(e){var t=this.pos,r=this.readInt(16,e);return r===null&&this.invalidStringToken(t,"Bad character escape sequence"),r};b.readWord1=function(){this.containsEsc=!1;for(var e="",t=!0,r=this.pos,i=this.options.ecmaVersion>=6;this.pos<this.input.length;){var a=this.fullCharCodeAtPos();if(le(a,i))this.pos+=a<=65535?1:2;else if(a===92){this.containsEsc=!0,e+=this.input.slice(r,this.pos);var s=this.pos;this.input.charCodeAt(++this.pos)!==117&&this.invalidStringToken(this.pos,"Expecting Unicode escape sequence \\uXXXX"),++this.pos;var n=this.readCodePoint();(t?U:le)(n,i)||this.invalidStringToken(s,"Invalid Unicode escape"),e+=te(n),r=this.pos}else break;t=!1}return e+this.input.slice(r,this.pos)};b.readWord=function(){var e=this.readWord1(),t=o.name;return this.keywords.test(e)&&(t=wt[e]),this.finishToken(t,e)};var Cs="8.16.0";$.acorn={Parser:$,version:Cs,defaultOptions:yt,Position:$e,SourceLocation:Be,getLineInfo:Tr,Node:Je,TokenType:S,tokTypes:o,keywordTypes:wt,TokContext:q,tokContexts:Q,isIdentifierChar:le,isIdentifierStart:U,Token:Et,isNewLine:ye,lineBreak:R,lineBreakG:ts,nonASCIIwhitespace:$r};function At(e,t){return $.parse(e,t)}const{stringify:js}=JSON;if(!String.prototype.repeat)throw new Error("String.prototype.repeat is undefined, see https://github.com/davidbonnet/astring#installation");if(!String.prototype.endsWith)throw new Error("String.prototype.endsWith is undefined, see https://github.com/davidbonnet/astring#installation");const Ae={"||":2,"??":3,"&&":4,"|":5,"^":6,"&":7,"==":8,"!=":8,"===":8,"!==":8,"<":9,">":9,"<=":9,">=":9,in:9,instanceof:9,"<<":10,">>":10,">>>":10,"+":11,"-":11,"*":12,"%":12,"/":12,"**":13},G=17,Rs={ArrayExpression:20,TaggedTemplateExpression:20,ThisExpression:20,Identifier:20,PrivateIdentifier:20,Literal:18,TemplateLiteral:20,Super:20,SequenceExpression:20,MemberExpression:19,ChainExpression:19,CallExpression:19,NewExpression:19,ArrowFunctionExpression:G,ClassExpression:G,FunctionExpression:G,ObjectExpression:G,UpdateExpression:16,UnaryExpression:15,AwaitExpression:15,BinaryExpression:14,LogicalExpression:13,ConditionalExpression:4,AssignmentExpression:3,YieldExpression:2,RestElement:1};function de(e,t){const{generator:r}=e;if(e.write("("),t!=null&&t.length>0){r[t[0].type](t[0],e);const{length:i}=t;for(let a=1;a<i;a++){const s=t[a];e.write(", "),r[s.type](s,e)}}e.write(")")}function ni(e,t,r,i){const a=e.expressionsPrecedence[t.type];if(a===G)return!0;const s=e.expressionsPrecedence[r.type];return a!==s?!i&&a===15&&s===14&&r.operator==="**"||a<s:a!==13&&a!==14?!1:t.operator==="**"&&r.operator==="**"?!i:a===13&&s===13&&(t.operator==="??"||r.operator==="??")?!0:i?Ae[t.operator]<=Ae[r.operator]:Ae[t.operator]<Ae[r.operator]}function Ce(e,t,r,i){const{generator:a}=e;ni(e,t,r,i)?(e.write("("),a[t.type](t,e),e.write(")")):a[t.type](t,e)}function Xs(e,t,r,i){const a=t.split(`
`),s=a.length-1;if(e.write(a[0].trim()),s>0){e.write(i);for(let n=1;n<s;n++)e.write(r+a[n].trim()+i);e.write(r+a[s].trim())}}function Z(e,t,r,i){const{length:a}=t;for(let s=0;s<a;s++){const n=t[s];e.write(r),n.type[0]==="L"?e.write("// "+n.value.trim()+`
`,n):(e.write("/*"),Xs(e,n.value,r,i),e.write("*/"+i))}}function Ls(e){let t=e;for(;t!=null;){const{type:r}=t;if(r[0]==="C"&&r[1]==="a")return!0;if(r[0]==="M"&&r[1]==="e"&&r[2]==="m")t=t.object;else return!1}}function Ot(e,t){const{generator:r}=e,{declarations:i}=t;e.write(t.kind+" ");const{length:a}=i;if(a>0){r.VariableDeclarator(i[0],e);for(let s=1;s<a;s++)e.write(", "),r.VariableDeclarator(i[s],e)}}let er,tr,rr,ir,ar,sr;const Is={Program(e,t){const r=t.indent.repeat(t.indentLevel),{lineEnd:i,writeComments:a}=t;a&&e.comments!=null&&Z(t,e.comments,r,i);const s=e.body,{length:n}=s;for(let l=0;l<n;l++){const u=s[l];a&&u.comments!=null&&Z(t,u.comments,r,i),t.write(r),this[u.type](u,t),t.write(i)}a&&e.trailingComments!=null&&Z(t,e.trailingComments,r,i)},BlockStatement:sr=function(e,t){const r=t.indent.repeat(t.indentLevel++),{lineEnd:i,writeComments:a}=t,s=r+t.indent;t.write("{");const n=e.body;if(n!=null&&n.length>0){t.write(i),a&&e.comments!=null&&Z(t,e.comments,s,i);const{length:l}=n;for(let u=0;u<l;u++){const c=n[u];a&&c.comments!=null&&Z(t,c.comments,s,i),t.write(s),this[c.type](c,t),t.write(i)}t.write(r)}else a&&e.comments!=null&&(t.write(i),Z(t,e.comments,s,i),t.write(r));a&&e.trailingComments!=null&&Z(t,e.trailingComments,s,i),t.write("}"),t.indentLevel--},ClassBody:sr,StaticBlock(e,t){t.write("static "),this.BlockStatement(e,t)},EmptyStatement(e,t){t.write(";")},ExpressionStatement(e,t){const r=t.expressionsPrecedence[e.expression.type];r===G||r===3&&e.expression.left.type[0]==="O"?(t.write("("),this[e.expression.type](e.expression,t),t.write(")")):this[e.expression.type](e.expression,t),t.write(";")},IfStatement(e,t){t.write("if ("),this[e.test.type](e.test,t),t.write(") "),this[e.consequent.type](e.consequent,t),e.alternate!=null&&(t.write(" else "),this[e.alternate.type](e.alternate,t))},LabeledStatement(e,t){this[e.label.type](e.label,t),t.write(": "),this[e.body.type](e.body,t)},BreakStatement(e,t){t.write("break"),e.label!=null&&(t.write(" "),this[e.label.type](e.label,t)),t.write(";")},ContinueStatement(e,t){t.write("continue"),e.label!=null&&(t.write(" "),this[e.label.type](e.label,t)),t.write(";")},WithStatement(e,t){t.write("with ("),this[e.object.type](e.object,t),t.write(") "),this[e.body.type](e.body,t)},SwitchStatement(e,t){const r=t.indent.repeat(t.indentLevel++),{lineEnd:i,writeComments:a}=t;t.indentLevel++;const s=r+t.indent,n=s+t.indent;t.write("switch ("),this[e.discriminant.type](e.discriminant,t),t.write(") {"+i);const{cases:l}=e,{length:u}=l;for(let c=0;c<u;c++){const p=l[c];a&&p.comments!=null&&Z(t,p.comments,s,i),p.test?(t.write(s+"case "),this[p.test.type](p.test,t),t.write(":"+i)):t.write(s+"default:"+i);const{consequent:h}=p,{length:O}=h;for(let f=0;f<O;f++){const y=h[f];a&&y.comments!=null&&Z(t,y.comments,n,i),t.write(n),this[y.type](y,t),t.write(i)}}t.indentLevel-=2,t.write(r+"}")},ReturnStatement(e,t){t.write("return"),e.argument&&(t.write(" "),this[e.argument.type](e.argument,t)),t.write(";")},ThrowStatement(e,t){t.write("throw "),this[e.argument.type](e.argument,t),t.write(";")},TryStatement(e,t){if(t.write("try "),this[e.block.type](e.block,t),e.handler){const{handler:r}=e;r.param==null?t.write(" catch "):(t.write(" catch ("),this[r.param.type](r.param,t),t.write(") ")),this[r.body.type](r.body,t)}e.finalizer&&(t.write(" finally "),this[e.finalizer.type](e.finalizer,t))},WhileStatement(e,t){t.write("while ("),this[e.test.type](e.test,t),t.write(") "),this[e.body.type](e.body,t)},DoWhileStatement(e,t){t.write("do "),this[e.body.type](e.body,t),t.write(" while ("),this[e.test.type](e.test,t),t.write(");")},ForStatement(e,t){if(t.write("for ("),e.init!=null){const{init:r}=e;r.type[0]==="V"?Ot(t,r):this[r.type](r,t)}t.write("; "),e.test&&this[e.test.type](e.test,t),t.write("; "),e.update&&this[e.update.type](e.update,t),t.write(") "),this[e.body.type](e.body,t)},ForInStatement:er=function(e,t){t.write(`for ${e.await?"await ":""}(`);const{left:r}=e;r.type[0]==="V"?Ot(t,r):this[r.type](r,t),t.write(e.type[3]==="I"?" in ":" of "),this[e.right.type](e.right,t),t.write(") "),this[e.body.type](e.body,t)},ForOfStatement:er,DebuggerStatement(e,t){t.write("debugger;",e)},FunctionDeclaration:tr=function(e,t){t.write((e.async?"async ":"")+(e.generator?"function* ":"function ")+(e.id?e.id.name:""),e),de(t,e.params),t.write(" "),this[e.body.type](e.body,t)},FunctionExpression:tr,VariableDeclaration(e,t){Ot(t,e),t.write(";")},VariableDeclarator(e,t){this[e.id.type](e.id,t),e.init!=null&&(t.write(" = "),this[e.init.type](e.init,t))},ClassDeclaration(e,t){if(t.write("class "+(e.id?`${e.id.name} `:""),e),e.superClass){t.write("extends ");const{superClass:r}=e,{type:i}=r,a=t.expressionsPrecedence[i];(i[0]!=="C"||i[1]!=="l"||i[5]!=="E")&&(a===G||a<t.expressionsPrecedence.ClassExpression)?(t.write("("),this[e.superClass.type](r,t),t.write(")")):this[r.type](r,t),t.write(" ")}this.ClassBody(e.body,t)},ImportDeclaration(e,t){t.write("import ");const{specifiers:r,attributes:i}=e,{length:a}=r;let s=0;if(a>0){for(;s<a;){s>0&&t.write(", ");const n=r[s],l=n.type[6];if(l==="D")t.write(n.local.name,n),s++;else if(l==="N")t.write("* as "+n.local.name,n),s++;else break}if(s<a){for(t.write("{");;){const n=r[s],{name:l}=n.imported;if(t.write(l,n),l!==n.local.name&&t.write(" as "+n.local.name),++s<a)t.write(", ");else break}t.write("}")}t.write(" from ")}if(this.Literal(e.source,t),i&&i.length>0){t.write(" with { ");for(let n=0;n<i.length;n++)this.ImportAttribute(i[n],t),n<i.length-1&&t.write(", ");t.write(" }")}t.write(";")},ImportAttribute(e,t){this.Identifier(e.key,t),t.write(": "),this.Literal(e.value,t)},ImportExpression(e,t){t.write("import("),this[e.source.type](e.source,t),t.write(")")},ExportDefaultDeclaration(e,t){t.write("export default "),this[e.declaration.type](e.declaration,t),t.expressionsPrecedence[e.declaration.type]!=null&&e.declaration.type[0]!=="F"&&t.write(";")},ExportNamedDeclaration(e,t){if(t.write("export "),e.declaration)this[e.declaration.type](e.declaration,t);else{t.write("{");const{specifiers:r}=e,{length:i}=r;if(i>0)for(let a=0;;){const s=r[a],{name:n}=s.local;if(t.write(n,s),n!==s.exported.name&&t.write(" as "+s.exported.name),++a<i)t.write(", ");else break}if(t.write("}"),e.source&&(t.write(" from "),this.Literal(e.source,t)),e.attributes&&e.attributes.length>0){t.write(" with { ");for(let a=0;a<e.attributes.length;a++)this.ImportAttribute(e.attributes[a],t),a<e.attributes.length-1&&t.write(", ");t.write(" }")}t.write(";")}},ExportAllDeclaration(e,t){if(e.exported!=null?t.write("export * as "+e.exported.name+" from "):t.write("export * from "),this.Literal(e.source,t),e.attributes&&e.attributes.length>0){t.write(" with { ");for(let r=0;r<e.attributes.length;r++)this.ImportAttribute(e.attributes[r],t),r<e.attributes.length-1&&t.write(", ");t.write(" }")}t.write(";")},MethodDefinition(e,t){e.static&&t.write("static ");const r=e.kind[0];(r==="g"||r==="s")&&t.write(e.kind+" "),e.value.async&&t.write("async "),e.value.generator&&t.write("*"),e.computed?(t.write("["),this[e.key.type](e.key,t),t.write("]")):this[e.key.type](e.key,t),de(t,e.value.params),t.write(" "),this[e.value.body.type](e.value.body,t)},ClassExpression(e,t){this.ClassDeclaration(e,t)},ArrowFunctionExpression(e,t){t.write(e.async?"async ":"",e);const{params:r}=e;r!=null&&(r.length===1&&r[0].type[0]==="I"?t.write(r[0].name,r[0]):de(t,e.params)),t.write(" => "),e.body.type[0]==="O"?(t.write("("),this.ObjectExpression(e.body,t),t.write(")")):this[e.body.type](e.body,t)},ThisExpression(e,t){t.write("this",e)},Super(e,t){t.write("super",e)},RestElement:rr=function(e,t){t.write("..."),this[e.argument.type](e.argument,t)},SpreadElement:rr,YieldExpression(e,t){t.write(e.delegate?"yield*":"yield"),e.argument&&(t.write(" "),this[e.argument.type](e.argument,t))},AwaitExpression(e,t){t.write("await ",e),Ce(t,e.argument,e)},TemplateLiteral(e,t){const{quasis:r,expressions:i}=e;t.write("`");const{length:a}=i;for(let n=0;n<a;n++){const l=i[n],u=r[n];t.write(u.value.raw,u),t.write("${"),this[l.type](l,t),t.write("}")}const s=r[r.length-1];t.write(s.value.raw,s),t.write("`")},TemplateElement(e,t){t.write(e.value.raw,e)},TaggedTemplateExpression(e,t){Ce(t,e.tag,e),this[e.quasi.type](e.quasi,t)},ArrayExpression:ar=function(e,t){if(t.write("["),e.elements.length>0){const{elements:r}=e,{length:i}=r;for(let a=0;;){const s=r[a];if(s!=null&&this[s.type](s,t),++a<i)t.write(", ");else{s==null&&t.write(", ");break}}}t.write("]")},ArrayPattern:ar,ObjectExpression(e,t){const r=t.indent.repeat(t.indentLevel++),{lineEnd:i,writeComments:a}=t,s=r+t.indent;if(t.write("{"),e.properties.length>0){t.write(i),a&&e.comments!=null&&Z(t,e.comments,s,i);const n=","+i,{properties:l}=e,{length:u}=l;for(let c=0;;){const p=l[c];if(a&&p.comments!=null&&Z(t,p.comments,s,i),t.write(s),this[p.type](p,t),++c<u)t.write(n);else break}t.write(i),a&&e.trailingComments!=null&&Z(t,e.trailingComments,s,i),t.write(r+"}")}else a?e.comments!=null?(t.write(i),Z(t,e.comments,s,i),e.trailingComments!=null&&Z(t,e.trailingComments,s,i),t.write(r+"}")):e.trailingComments!=null?(t.write(i),Z(t,e.trailingComments,s,i),t.write(r+"}")):t.write("}"):t.write("}");t.indentLevel--},Property(e,t){e.method||e.kind[0]!=="i"?this.MethodDefinition(e,t):(e.shorthand||(e.computed?(t.write("["),this[e.key.type](e.key,t),t.write("]")):this[e.key.type](e.key,t),t.write(": ")),this[e.value.type](e.value,t))},PropertyDefinition(e,t){if(e.static&&t.write("static "),e.computed&&t.write("["),this[e.key.type](e.key,t),e.computed&&t.write("]"),e.value==null){e.key.type[0]!=="F"&&t.write(";");return}t.write(" = "),this[e.value.type](e.value,t),t.write(";")},ObjectPattern(e,t){if(t.write("{"),e.properties.length>0){const{properties:r}=e,{length:i}=r;for(let a=0;this[r[a].type](r[a],t),++a<i;)t.write(", ")}t.write("}")},SequenceExpression(e,t){de(t,e.expressions)},UnaryExpression(e,t){if(e.prefix){const{operator:r,argument:i,argument:{type:a}}=e;t.write(r);const s=ni(t,i,e);!s&&(r.length>1||a[0]==="U"&&(a[1]==="n"||a[1]==="p")&&i.prefix&&i.operator[0]===r&&(r==="+"||r==="-"))&&t.write(" "),s?(t.write(r.length>1?" (":"("),this[a](i,t),t.write(")")):this[a](i,t)}else this[e.argument.type](e.argument,t),t.write(e.operator)},UpdateExpression(e,t){e.prefix?(t.write(e.operator),this[e.argument.type](e.argument,t)):(this[e.argument.type](e.argument,t),t.write(e.operator))},AssignmentExpression(e,t){this[e.left.type](e.left,t),t.write(" "+e.operator+" "),this[e.right.type](e.right,t)},AssignmentPattern(e,t){this[e.left.type](e.left,t),t.write(" = "),this[e.right.type](e.right,t)},BinaryExpression:ir=function(e,t){const r=e.operator==="in";r&&t.write("("),Ce(t,e.left,e,!1),t.write(" "+e.operator+" "),Ce(t,e.right,e,!0),r&&t.write(")")},LogicalExpression:ir,ConditionalExpression(e,t){const{test:r}=e,i=t.expressionsPrecedence[r.type];i===G||i<=t.expressionsPrecedence.ConditionalExpression?(t.write("("),this[r.type](r,t),t.write(")")):this[r.type](r,t),t.write(" ? "),this[e.consequent.type](e.consequent,t),t.write(" : "),this[e.alternate.type](e.alternate,t)},NewExpression(e,t){t.write("new ");const r=t.expressionsPrecedence[e.callee.type];r===G||r<t.expressionsPrecedence.CallExpression||Ls(e.callee)?(t.write("("),this[e.callee.type](e.callee,t),t.write(")")):this[e.callee.type](e.callee,t),de(t,e.arguments)},CallExpression(e,t){const r=t.expressionsPrecedence[e.callee.type];r===G||r<t.expressionsPrecedence.CallExpression?(t.write("("),this[e.callee.type](e.callee,t),t.write(")")):this[e.callee.type](e.callee,t),e.optional&&t.write("?."),de(t,e.arguments)},ChainExpression(e,t){this[e.expression.type](e.expression,t)},MemberExpression(e,t){const r=t.expressionsPrecedence[e.object.type];r===G||r<t.expressionsPrecedence.MemberExpression?(t.write("("),this[e.object.type](e.object,t),t.write(")")):this[e.object.type](e.object,t),e.computed?(e.optional&&t.write("?."),t.write("["),this[e.property.type](e.property,t),t.write("]")):(e.optional?t.write("?."):t.write("."),this[e.property.type](e.property,t))},MetaProperty(e,t){t.write(e.meta.name+"."+e.property.name,e)},Identifier(e,t){t.write(e.name,e)},PrivateIdentifier(e,t){t.write(`#${e.name}`,e)},Literal(e,t){e.raw!=null?t.write(e.raw,e):e.regex!=null?this.RegExpLiteral(e,t):e.bigint!=null?t.write(e.bigint+"n",e):t.write(js(e.value),e)},RegExpLiteral(e,t){const{regex:r}=e;t.write(`/${r.pattern}/${r.flags}`,e)}},Vs={};class Ns{constructor(t){const r=t??Vs;this.output="",r.output!=null?(this.output=r.output,this.write=this.writeToStream):this.output="",this.generator=r.generator!=null?r.generator:Is,this.expressionsPrecedence=r.expressionsPrecedence!=null?r.expressionsPrecedence:Rs,this.indent=r.indent!=null?r.indent:"  ",this.lineEnd=r.lineEnd!=null?r.lineEnd:`
`,this.indentLevel=r.startingIndentLevel!=null?r.startingIndentLevel:0,this.writeComments=r.comments?r.comments:!1,r.sourceMap!=null&&(this.write=r.output==null?this.writeAndMap:this.writeToStreamAndMap,this.sourceMap=r.sourceMap,this.line=1,this.column=0,this.lineEndSize=this.lineEnd.split(`
`).length-1,this.mapping={original:null,generated:this,name:void 0,source:r.sourceMap.file||r.sourceMap._file})}write(t){this.output+=t}writeToStream(t){this.output.write(t)}writeAndMap(t,r){this.output+=t,this.map(t,r)}writeToStreamAndMap(t,r){this.output.write(t),this.map(t,r)}map(t,r){if(r!=null){const{type:s}=r;if(s[0]==="L"&&s[2]==="n"){this.column=0,this.line++;return}if(r.loc!=null){const{mapping:n}=this;n.original=r.loc.start,n.name=r.name,this.sourceMap.addMapping(n)}if(s[0]==="T"&&s[8]==="E"||s[0]==="L"&&s[1]==="i"&&typeof r.value=="string"){const{length:n}=t;let{column:l,line:u}=this;for(let c=0;c<n;c++)t[c]===`
`?(l=0,u++):l++;this.column=l,this.line=u;return}}const{length:i}=t,{lineEnd:a}=this;i>0&&(this.lineEndSize>0&&(a.length===1?t[i-1]===a:t.endsWith(a))?(this.line+=this.lineEndSize,this.column=0):this.column+=i)}toString(){return this.output}}function Ge(e,t){const r=new Ns(t);return r.generator[e.type](e,r),r.output}let j=null,oi=0,W=[],ee=0,D=null,pe=new Set,oe=!1,tt=new Set;function Ys(e){const t=At(e,{ecmaVersion:"latest",sourceType:"script",locations:!0}),r=ci(t,e),i=li(t.body);oe=i.some(ui),tt=new Set,D=null,pe=new Set,ee=0,j=null,oi=0,$i=0,W=[];const a=Hs(at([],t.body),Js(t));V(t.body,[],"program"),t.body.unshift(a);const s=Ge(t);return i.map(l=>l.expression.raw+`;
`).join("")+Gs(s,r)+s}function li(e){let t=0;for(;t<e.length&&typeof e[t].directive=="string";)t++;return e.splice(0,t)}function ui(e){return e.directive==="use strict"}function B(e,t,r=null){if(!(!e||typeof e.type!="string")&&t(e,r)!==!1){for(const[i,a]of Object.entries(e))if(!(i==="loc"||i.startsWith("_")))if(Array.isArray(a))for(const s of a)B(s,t,e);else a&&typeof a.type=="string"&&B(a,t,e)}}function ci(e,t){const r=[];return B(e,(i,a)=>{if(i.type==="CallExpression"&&i.callee.type==="Identifier"&&qs.has(i.callee.name))return!1;if(i.type==="ClassDeclaration"||i.type==="ClassExpression")r.push({kind:"class",text:t.slice(i.start,i.end),line:i.loc?.start.line??0});else if(ae.has(i.type)){const s=a&&a.value===i&&(a.type==="MethodDefinition"||a.type==="Property"&&(a.method||a.kind!=="init"))?a:null;let n=s?s.start:i.start;s?.static&&(n+=/^static\s*/.exec(t.slice(n))?.[0].length??0),r.push({kind:s?"method":i.type,text:t.slice(n,i.end),line:i.loc?.start.line??0})}}),r}function zs(e){let t=3735928559,r=1103547991;for(let i=0;i<e.length;i++){const a=e.charCodeAt(i);t=Math.imul(t^a,2654435761),r=Math.imul(r^a,1597334677)}return t=Math.imul(t^t>>>16,2246822507)^Math.imul(r^r>>>13,3266489909),r=Math.imul(r^r>>>16,2246822507)^Math.imul(t^t>>>13,3266489909),e.length+":"+(r>>>0).toString(36)+(t>>>0).toString(36)}const Ms=new Set(["__capture__","__condition__","__popFrame__","__endScript__"]),qs=new Set(["__pushFrame__","__reads__","__scope__","__enter__","__setGlobals__","__privateNames__"]);function Gs(e,t){const r=At(e,{ecmaVersion:"latest",sourceType:"script",locations:!0}),i=ci(r,e),a={},s=[];i.length===t.length&&i.every((p,h)=>p.kind===t[h].kind)&&i.forEach((p,h)=>{p.text!==t[h].text&&(a[zs(p.text)]=t[h].text),s.push([p.line,t[h].line])}),B(r,p=>{if(p.type!=="CallExpression"||p.callee.type!=="Identifier"||!Ms.has(p.callee.name))return;const h=p.arguments[p.callee.name==="__capture__"||p.callee.name==="__endScript__"?0:1],O=h?.type==="Literal"?h.value:h?.type==="ArrayExpression"?h.elements[0]?.value:null;typeof O=="number"&&O>0&&s.push([p.loc.start.line,O])}),s.sort((p,h)=>p[0]-h[0]);const n=e.split(`
`).length,l=[0,0,0];let u=0,c=0;for(let p=1;p<=n;p++){for(;u<s.length&&s[u][0]<=p;)c=s[u++][1];l.push(c)}return`__programLines__(${JSON.stringify(l)});
__sourceTexts__(${JSON.stringify(a)});
`}function pi(e){const t=[];for(const i of e)if(i.type==="FunctionDeclaration"&&i.id)t.push(i.id.name);else if(i.type==="VariableDeclaration"&&i.kind==="var")for(const a of i.declarations)_(a.id,t);else hi(i,t);const r=new Set(xe(e));return t.filter(i=>!r.has(i)||!tt.has(i))}function hi(e,t,r=!1){if(!e||typeof e.type!="string"||ae.has(e.type)&&e.type!=="FunctionDeclaration")return;if(e.type==="FunctionDeclaration"){r&&!oe&&e.id&&!t.includes(e.id.name)&&(t.push(e.id.name),tt.add(e.id.name));return}if(e.type==="VariableDeclaration"){if(e.kind==="var")for(const a of e.declarations)_(a.id,t);return}const i=[];switch(e.type){case"BlockStatement":case"StaticBlock":i.push(...e.body);break;case"IfStatement":i.push(e.consequent,e.alternate);break;case"ForStatement":i.push(e.init,e.body);break;case"ForInStatement":case"ForOfStatement":i.push(e.left,e.body);break;case"WhileStatement":case"DoWhileStatement":case"LabeledStatement":case"WithStatement":i.push(e.body);break;case"TryStatement":i.push(e.block,e.handler?.body,e.finalizer);break;case"SwitchStatement":for(const a of e.cases)i.push(...a.consequent);break}for(const a of i)a&&hi(a,t,!0)}function Ws(e){const t=[];if(e.type==="VariableDeclaration")for(const r of e.declarations)_(r.id,t);else(e.type==="FunctionDeclaration"&&e.id||e.type==="ClassDeclaration"&&e.id)&&t.push(e.id.name);return t}function _(e,t){if(e)if(e.type==="Identifier")t.push(e.name);else if(e.type==="ObjectPattern")for(const r of e.properties)r.type==="RestElement"?_(r.argument,t):_(r.value,t);else if(e.type==="ArrayPattern")for(const r of e.elements)r&&_(r,t);else e.type==="RestElement"?_(e.argument,t):e.type==="AssignmentPattern"&&_(e.left,t)}function Ds(e,t){return{type:"ExpressionStatement",expression:P("__capture__",[vi(e,t),...rt()])}}function rt(){return j?[{type:"Identifier",name:j}]:[]}function Oi(){return rt()[0]??We()}function We(){return{type:"Literal",value:null,raw:"null"}}function it(){return{type:"UnaryExpression",operator:"void",prefix:!0,argument:{type:"Literal",value:0,raw:"0"}}}function Ee(e){const t={type:"Identifier",name:"__v__"},r=[...new Set(e)],i=r.map((a,s)=>({type:"TryStatement",block:{type:"BlockStatement",body:[{type:"ExpressionStatement",expression:{type:"AssignmentExpression",operator:"=",left:{type:"MemberExpression",object:t,property:{type:"Literal",value:s},computed:!0,optional:!1},right:{type:"Identifier",name:a}}}]},handler:{type:"CatchClause",param:{type:"Identifier",name:"__e__"},body:{type:"BlockStatement",body:[]}},finalizer:null}));return[{type:"Literal",value:r.join(" ")},{type:"ArrowFunctionExpression",id:null,params:[t],expression:!1,generator:!1,async:!1,body:{type:"BlockStatement",body:i}}]}function fi(e,t,r,i=0){const a=t&&t.length>0,s=[{type:"Literal",value:e}];return(a||r||i)&&s.push(...a?Ee(t):[We(),We()]),(r||i)&&s.push(r?{type:"ThisExpression"}:it()),i&&s.push({type:"Literal",value:i}),P("__pushFrame__",s)}function di(e,t){if(e.length===0&&!t)return[];const r=[{type:"Identifier",name:"__fr__"},...Ee(e)];return t&&r.push({type:"Literal",value:!0}),[{type:"ExpressionStatement",expression:P("__reads__",r)}]}function mi(e){return gi("var","__fr__",e)}function gi(e,t,r){return{type:"VariableDeclaration",kind:e,declarations:[{type:"VariableDeclarator",id:{type:"Identifier",name:t},init:r}]}}function P(e,t){return{type:"CallExpression",callee:{type:"Identifier",name:e},arguments:t,optional:!1}}function Ct(e,t){return{type:"TryStatement",block:{type:"BlockStatement",body:e},handler:null,finalizer:{type:"BlockStatement",body:[{type:"ExpressionStatement",expression:t}]}}}const ae=new Set(["FunctionDeclaration","FunctionExpression","ArrowFunctionExpression","ClassDeclaration","ClassExpression"]);function yi(e,t){e.type==="LabeledStatement"&&(e.body._labeled=!0);for(const r of Object.keys(e)){if(r==="loc"||r.startsWith("_"))continue;const i=e[r];if(Array.isArray(i))for(let a=0;a<i.length;a++)i[a]&&typeof i[a].type=="string"&&(i[a]=nr(i[a],t));else i&&typeof i.type=="string"&&(e[r]=nr(i,t))}}function nr(e,t){if(ae.has(e.type))return e;yi(e,t);const r={type:"Identifier",name:"__fr__"};if(e.type==="AwaitExpression"||e.type==="YieldExpression"){const a=e.delegate?P("__delegate__",[r,e.argument,...t?[{type:"Literal",value:!0}]:[]]):P("__suspend__",[r,e.argument??it()]);return P("__resume__",[r,{...e,argument:a}])}const i=()=>({type:"ExpressionStatement",expression:P("__resume__",[r])});return e.type==="CatchClause"&&e.body.body.unshift(i()),e.type==="TryStatement"&&e.finalizer&&e.finalizer.body.unshift(i()),e.type==="ForOfStatement"&&e.await&&(e.right=P("__awaiting__",[r,e.right,{type:"Literal",value:Bs(e.right)}]),e.body.body.unshift(i())),e.type==="ForOfStatement"&&e.await&&!e._labeled||e.type==="LabeledStatement"&&Us(jt(e))&&!e._labeled?{type:"BlockStatement",body:[e,i()]}:e}function Us(e){return e.type==="ForOfStatement"&&!!e.await}function Bs(e){return e.type==="CallExpression"?`${Ge(e.callee)}(...) is not a function or its return value`:Ge(e)}function Fs(e){return{type:"ExpressionStatement",expression:P("__popFrame__",[it(),{type:"Literal",value:e},{type:"Literal",value:!0}])}}function vi(e,t){return t?{type:"ArrayExpression",elements:[{type:"Literal",value:e},{type:"Literal",value:t.start.column},{type:"Literal",value:t.end.column}]}:{type:"Literal",value:e}}function bi(e,t,r){const i=e.loc?.start?.line??0,a=[xi(e)?{type:"SequenceExpression",expressions:[P("__at__",rt()),e]}:e,vi(i,t),{type:"Literal",value:Ge(e)}];return(j||r)&&a.push(Oi()),r&&(a.push({type:"Literal",value:r.name}),r.vars.length&&a.push({type:"Literal",value:r.vars.join(" ")},{type:"ArrayExpression",elements:r.vars.map(s=>({type:"Identifier",name:s}))})),P("__condition__",a)}function xi(e){let t=!1;return B(e,r=>ae.has(r.type)?!1:((r.type==="CallExpression"||r.type==="NewExpression"||r.type==="TaggedTemplateExpression")&&(t=!0),!t)),t}function Ks(){return{type:"ExpressionStatement",_isLoopGuard:!0,expression:P("__loop__",[])}}function at(e,t){return[...new Set([...e,...pi(t),...xe(t)])]}function Si(e){return[...xe(e),...e.filter(t=>t.type==="FunctionDeclaration"&&t.id).map(t=>t.id.name)]}function ki(e,t){const[r,i]=[j,W],a=()=>{[j,W]=[r,i]};if(e.length===0)return{made:null,name:"",leave:a};const s=!t.ownFrame&&e.some(u=>i.includes(u)&&!tt.has(u)),n=t.ownFrame||s?t.name:null,l=[Oi(),n===null?We():{type:"Literal",value:n},...Ee(e)];return s&&l.push({type:"Literal",value:!0}),j=`__s${++oi}__`,W=n===null?[...i,...e]:e,{made:P("__scope__",l),name:j,leave:a}}function V(e,t,r){const i=typeof r=="string"?null:ki([...r.head??[],...Si(e)],r);r==="program"&&(W=at([],e));const a=pi(e),s=[...t];for(const h of a)s.includes(h)||s.push(h);const n=new Set(xe(e)),l=()=>s.filter(h=>!n.has(h)),c=([...e].reverse().find(h=>h.type!=="FunctionDeclaration")??e[e.length-1])?.loc?.start?.line??0;let p=0;for(;p<e.length;){const h=e[p],O=h.loc?.start?.line??0,f=jt(h);if(f.type==="ForStatement"&&f.init){if(f.test?.loc&&(f._testColRange=f.test.loc),f.init.type==="VariableDeclaration"&&f.init.kind==="var"){const y=f.init;y._forColumnRange=y.loc,f.init=null,e.splice(p,0,y);continue}else if(f.init.type!=="VariableDeclaration"){const y={type:"ExpressionStatement",expression:f.init,loc:f.init.loc,_forColumnRange:f.init.loc};f.init=null,e.splice(p,0,y);continue}}O>0&&en(tn(h))&&(e.splice(p,0,Ds(O,h._forColumnRange??void 0)),p+=1),kt(h,l());for(const y of Ws(h))n.delete(y),s.includes(y)||s.push(y);if(f._around){const{before:y,after:k}=f._around;delete f._around,e[p]={type:"BlockStatement",body:[...y,h,...k]}}p+=1}r==="program"&&e.push({type:"ExpressionStatement",expression:P("__endScript__",[{type:"Literal",value:c}])}),i&&(i.made&&e.unshift(gi("const",i.name,i.made)),i.leave())}function Hs(e,t){const r=Ee(e);return t.length&&r.push({type:"ArrayExpression",elements:t.map(i=>({type:"Literal",value:i}))}),{type:"ExpressionStatement",expression:P("__setGlobals__",r)}}function Qi(e,t=[]){return B(e,r=>{r.type==="AssignmentExpression"?_(r.left,t):r.type==="UpdateExpression"?_(r.argument,t):(r.type==="ForInStatement"||r.type==="ForOfStatement")&&r.left.type!=="VariableDeclaration"&&_(r.left,t)}),t}function Js(e){const t=new Set;return B(e,r=>{if(r.type==="Program")for(const i of Ue([],r,null))t.add(i);else if(ae.has(r.type))for(const i of Ue(r.params??[],r.body,r.id))t.add(i)}),[...new Set(Qi(e))].filter(r=>!t.has(r))}function wi(e,t){const r=[],i=a=>{if(!(a.type==="ClassDeclaration"||a.type==="ClassExpression"||!ae.has(a.type)))return Qi(a,r),!1};for(const a of e)B(a,i);return B(t,i),r}function Pi(e,t,r){return t.some(i=>e.has(i))||!!D?.some(i=>r.has(i))}function en(e){switch(e.type){case"FunctionDeclaration":case"EmptyStatement":case"BlockStatement":case"TryStatement":case"IfStatement":case"WhileStatement":case"DoWhileStatement":return!1;case"ForStatement":return!e.test;default:return!0}}function tn(e){return jt(e)}function xe(e){const t=[];for(const r of e)if(r.type==="VariableDeclaration"&&r.kind!=="var")for(const i of r.declarations)_(i.id,t);else r.type==="ClassDeclaration"&&r.id&&t.push(r.id.name);return t}class st extends Error{line;constructor(t){super(`${rn(t)} isn't supported in JSTutor yet`),this.name="UnsupportedSyntaxError",this.line=t.loc?.start?.line}}function rn(e){return e.type.replace(/([a-z])([A-Z])/g,"$1 $2").toLowerCase()}function jt(e){for(;e.type==="LabeledStatement";)e=e.body;return e}function an(e){if(e.type==="Identifier")return e.name;if(e.type==="PrivateIdentifier")return"#"+e.name;if(e.type==="Literal")return String(e.value)}function sn(e){if(e.type==="MemberExpression"&&!e.computed&&e.object.type==="Identifier"&&e.object.name==="Symbol"&&e.property.type==="Identifier")return`[Symbol.${e.property.name}]`;const t=xt(e);return t===void 0?void 0:t}function xt(e){if(e.type==="Literal"&&(typeof e.value=="string"||typeof e.value=="number"))return String(e.value);if(e.type==="TemplateLiteral"&&e.expressions.length===0)return e.quasis[0].value.cooked??void 0;if(e.type==="BinaryExpression"&&e.operator==="+"){const t=xt(e.left),r=xt(e.right);if(t!==void 0&&r!==void 0&&(typeof e.left.value!="number"||typeof e.right.value!="number"))return t+r}}function St(e){return e.computed?sn(e.key):an(e.key)}function De(e,t){if(!e||!t)return;(e.type==="FunctionExpression"||e.type==="ArrowFunctionExpression"||e.type==="ClassExpression")&&!e.id&&!e._inferredName&&(e._inferredName=t)}function kt(e,t){switch(e.type){case"FunctionDeclaration":Rt(e,t);break;case"IfStatement":w(e.test,t),e._isLoopGuard||(e.test=bi(e.test,void 0)),e.consequent.type!=="BlockStatement"&&(e.consequent={type:"BlockStatement",body:[e.consequent]}),V(e.consequent.body,t,{name:"if"}),e.alternate&&(e.alternate.type==="IfStatement"?kt(e.alternate,t):(e.alternate.type!=="BlockStatement"&&(e.alternate={type:"BlockStatement",body:[e.alternate]}),V(e.alternate.body,t,{name:"else"})));break;case"ForStatement":case"ForInStatement":case"ForOfStatement":case"WhileStatement":case"DoWhileStatement":un(e,t);break;case"LabeledStatement":kt(e.body,t);break;case"SwitchStatement":{w(e.discriminant,t);const r=new Set(e.cases.flatMap(s=>xe(s.consequent))),i=t.filter(s=>!r.has(s));for(const s of e.cases)s.test&&w(s.test,i);const a=ki([...new Set(e.cases.flatMap(s=>Si(s.consequent)))],{name:"switch"});for(const s of e.cases)s.consequent.length!==0&&(V(s.consequent,i,"made"),a.made&&s.consequent.unshift({type:"ExpressionStatement",expression:{type:"AssignmentExpression",operator:"=",left:{type:"Identifier",name:a.name},right:structuredClone(a.made)}}));a.leave(),a.made&&(e._around={before:[{type:"VariableDeclaration",kind:"let",declarations:[{type:"VariableDeclarator",id:{type:"Identifier",name:a.name},init:null}]}],after:[]});break}case"TryStatement":if(e.block&&V(e.block.body,t,{name:"try"}),e.handler&&e.handler.body){const r=[];e.handler.param&&(w(e.handler.param,t),_(e.handler.param,r)),V(e.handler.body.body,[...t,...r],{name:"catch",head:r})}e.finalizer&&V(e.finalizer.body,t,{name:"finally"});break;case"BlockStatement":V(e.body,t,{name:"inner"});break;case"VariableDeclaration":for(const r of e.declarations)w(r.id,t),r.init&&(r.id.type==="Identifier"&&De(r.init,r.id.name),w(r.init,t));break;case"ExpressionStatement":w(e.expression,t);break;case"ReturnStatement":case"ThrowStatement":e.argument&&w(e.argument,t);break;case"ClassDeclaration":Zi(e,t);break;case"WithStatement":w(e.object,t),e.body.type!=="BlockStatement"&&(e.body={type:"BlockStatement",body:[e.body]}),V(e.body.body,t,{name:"with"});break;case"EmptyStatement":case"BreakStatement":case"ContinueStatement":case"DebuggerStatement":break;default:throw new st(e)}}const nn={Identifier:[],Literal:[],ThisExpression:[],Super:[],MetaProperty:[],PrivateIdentifier:[],TemplateElement:[],ArrayExpression:["elements"],ObjectExpression:["properties"],Property:["key","value"],SpreadElement:["argument"],UnaryExpression:["argument"],UpdateExpression:["argument"],AwaitExpression:["argument"],YieldExpression:["argument"],BinaryExpression:["left","right"],LogicalExpression:["left","right"],AssignmentExpression:["left","right"],ConditionalExpression:["test","consequent","alternate"],CallExpression:["callee","arguments"],NewExpression:["callee","arguments"],MemberExpression:["object","property"],ChainExpression:["expression"],SequenceExpression:["expressions"],TemplateLiteral:["expressions"],TaggedTemplateExpression:["tag","quasi"],ParenthesizedExpression:["expression"],ImportExpression:["source","options"],ObjectPattern:["properties"],ArrayPattern:["elements"],AssignmentPattern:["left","right"],RestElement:["argument"]};function w(e,t){if(!e)return;switch(e.type){case"FunctionExpression":case"ArrowFunctionExpression":Rt(e,t);return;case"ClassExpression":Zi(e,t);return}const r=nn[e.type];if(!r)throw new st(e);e.type==="Property"&&De(e.value,St(e)),(e.type==="AssignmentExpression"||e.type==="AssignmentPattern")&&e.left.type==="Identifier"&&De(e.right,e.left.name);for(const i of r){const a=e[i];if(Array.isArray(a))for(const s of a)s&&w(s,t);else a&&w(a,t)}}function Rt(e,t){const r=j,i=W;j=null;const a=e.body.type==="BlockStatement"?li(e.body.body):[],s=oe;a.some(ui)&&(oe=!0);const n=D,l=ee;ee++;const u=Ue(e.params,e.body,e.type==="FunctionExpression"?e.id:null);D=ee>1?_i(t,n,u):null;const c=pe,p=wi(e.params,e.body),h=Pi(u,p,c);pe=new Set([...c,...p]);const O=e.id?.name||e._inferredName||"<anonymous>",f=[];for(const Se of e.params)_(Se,f);const y=e.body.type==="BlockStatement"?e.body.loc?.end?.line:void 0;let k;if(e.body.type==="BlockStatement")k=e.body.body;else{const Se={type:"ReturnStatement",argument:e.body,loc:e.body.loc};e.body={type:"BlockStatement",body:[Se]},k=e.body.body}const M=[...f],K=at(f,k);W=K;for(const Se of e.params)w(Se,M);const Lt=e.type!=="ArrowFunctionExpression"&&!e._skipThisCapture,Ai=on(e.params,O,f,Lt);V(k,M,"function"),e._skipThisCapture&&Ti(k),H(k),(e.async||e.generator)&&yi({type:"BlockStatement",body:k},!!e.async);const Ci=[...di(K,h),...k.splice(0,k.length),...y?[Fs(y)]:[]];k.push(mi(fi(O,D,Lt,Ai)),Ct(Ci,P("__leave__",[{type:"Identifier",name:"__fr__"}]))),k.unshift(...a),ee=l,D=n,pe=c,j=r,W=i,oe=s}let $i=0;function on(e,t,r,i){const a=[];for(const n of e)B(n,l=>{if(ae.has(l.type))return!1;if(!(l.type!=="AssignmentPattern"||!xi(l.right)))return a.push(l),!1});if(a.length===0)return 0;const s=++$i;for(const n of a){const l=[{type:"Literal",value:t},{type:"Literal",value:s},...Ee(r),...i?[{type:"ThisExpression"}]:[]];n.right={type:"SequenceExpression",expressions:[P("__enter__",l),P("__entered__",[n.right])]}}return s}const ln=new Set(["yield","await","let","static","implements","interface","package","private","protected","public","arguments"]);function _i(e,t,r){const i=[];for(const a of[...e,...t??[]])!r.has(a)&&!ln.has(a)&&!i.includes(a)&&i.push(a);return i}function Ue(e,t,r){const i=[];for(const s of e)_(s,i);r&&i.push(r.name);const a=s=>{if(!(!s||typeof s.type!="string")){if(s.type==="VariableDeclaration")for(const n of s.declarations)_(n.id,i);if(s.type==="CatchClause"&&s.param&&_(s.param,i),(s.type==="FunctionDeclaration"||s.type==="ClassDeclaration")&&s.id&&i.push(s.id.name),!ae.has(s.type))for(const[n,l]of Object.entries(s))n==="loc"||n.startsWith("_")||(Array.isArray(l)?l.forEach(a):l&&typeof l.type=="string"&&a(l))}};return a(t),new Set(i)}function Ti(e){for(const t of Object.keys(e)){if(t==="loc"||t.startsWith("_"))continue;const r=e[t],i=a=>!a||typeof a.type!="string"||ae.has(a.type)?a:(Ti(a),a.type==="CallExpression"&&a.callee.type==="Super"?P("__thisReady__",[{type:"Identifier",name:"__fr__"},a]):a);if(Array.isArray(r))for(let a=0;a<r.length;a++)r[a]=i(r[a]);else r&&typeof r.type=="string"&&(e[t]=i(r))}}function H(e){for(let t=0;t<e.length;t++){const r=e[t];if(r.type==="ReturnStatement"){const i=r.loc?.start?.line??0,a=r.argument?r.argument:it();r.argument={type:"CallExpression",callee:{type:"Identifier",name:"__popFrame__"},arguments:[a,{type:"Literal",value:i}],optional:!1}}else Xe(r)}}function Xe(e){if(e)switch(e.type){case"IfStatement":e.consequent?.type==="BlockStatement"?H(e.consequent.body):e.consequent&&Xe(e.consequent),e.alternate?.type==="BlockStatement"?H(e.alternate.body):e.alternate&&Xe(e.alternate);break;case"BlockStatement":H(e.body);break;case"TryStatement":e.block&&H(e.block.body),e.handler?.body&&H(e.handler.body.body),e.finalizer&&H(e.finalizer.body);break;case"SwitchStatement":for(const t of e.cases)t.consequent&&H(t.consequent);break;case"ForStatement":case"ForInStatement":case"ForOfStatement":case"WhileStatement":case"DoWhileStatement":case"LabeledStatement":e.body?.type==="BlockStatement"?H(e.body.body):e.body&&Xe(e.body);break}}function un(e,t){if(e.init)if(e.init.type==="VariableDeclaration")for(const u of e.init.declarations)w(u.id,t),u.init&&w(u.init,t);else w(e.init,t);if(e.test&&w(e.test,t),e.update&&w(e.update,t),e.right&&w(e.right,t),e.left)if(e.left.type==="VariableDeclaration")for(const u of e.left.declarations)w(u.id,t);else w(e.left,t);const r=[],i=e.type==="ForStatement"?e.init:e.left;if(i?.type==="VariableDeclaration"&&i.kind!=="var")for(const u of i.declarations)_(u.id,r);const a=e.type==="WhileStatement"||e.type==="DoWhileStatement",s=e.type==="ForInStatement"?"for...in":e.type==="ForOfStatement"?"for...of":e.type==="WhileStatement"?"while":e.type==="DoWhileStatement"?"do...while":"for";e.body.type!=="BlockStatement"&&(e.body={type:"BlockStatement",body:[e.body]});const n=e.body.body,l=r.length>0||a&&xe(n).length>0;e.test&&(e.test=bi(e.test,e._testColRange??void 0,l?{name:s,vars:r}:void 0),delete e._testColRange),V(n,[...t,...r],{name:s,ownFrame:l,head:r}),l&&!a&&n.push(Ct(n.splice(0,n.length),P("__at__",rt()))),n.unshift(Ks())}function Zi(e,t){const r=!!e.superClass;e.superClass&&w(e.superClass,t);const i=e.id?.name??e._inferredName,a=oe;oe=!0;const s=(e.body?.body??[]).filter(n=>n.type==="PropertyDefinition"&&n.key.type==="PrivateIdentifier").map(n=>n.key.name);for(const n of e.body?.body??[])if(n.computed&&w(n.key,t),n.type==="MethodDefinition")r&&n.kind==="constructor"&&(n.value._skipThisCapture=!0),n.value._inferredName=n.kind==="constructor"?i:St(n),Rt(n.value,t);else if(n.type==="PropertyDefinition")n.value&&(De(n.value,St(n)),w(n.value,t));else if(n.type==="StaticBlock")pn(n,t);else throw new st(n);oe=a,s.length>0&&e.body.body.unshift(cn(s))}function cn(e){const t={type:"Identifier",name:"o"},r={type:"Identifier",name:"absent"},i={type:"ObjectExpression",properties:e.map(a=>({type:"Property",key:{type:"Literal",value:"#"+a},value:{type:"ArrowFunctionExpression",id:null,params:[t,r],expression:!0,generator:!1,async:!1,body:{type:"ConditionalExpression",test:{type:"BinaryExpression",operator:"in",left:{type:"PrivateIdentifier",name:a},right:t},consequent:{type:"MemberExpression",object:t,property:{type:"PrivateIdentifier",name:a},computed:!1,optional:!1},alternate:r}},kind:"init",shorthand:!1,computed:!1,method:!1}))};return{type:"StaticBlock",body:[{type:"ExpressionStatement",expression:P("__privateNames__",[{type:"ThisExpression"},i])}]}}function pn(e,t){const[r,i]=[j,W],a=D,s=ee;j=null,ee++;const n=Ue([],{type:"BlockStatement",body:e.body},null);D=ee>1?_i(t,a,n):null;const l=at([],e.body);W=l;const u=pe,c=wi([],{type:"BlockStatement",body:e.body}),p=di(l,Pi(n,c,u));pe=new Set([...u,...c]),V(e.body,[],"function");const h=e.body.splice(0,e.body.length);e.body.push(mi(fi("<static_initializer>",D,!0)),Ct([...p,...h],P("__leave__",[{type:"Identifier",name:"__fr__"}]))),ee=s,D=a,pe=u,[j,W]=[r,i]}const Xt=String.raw`
  var global = globalThis;
  var Object = global.Object, Array = global.Array, Function = global.Function, String = global.String;
  var Number = global.Number, Boolean = global.Boolean, Symbol = global.Symbol, BigInt = global.BigInt;
  var Math = global.Math, JSON = global.JSON, Reflect = global.Reflect, Proxy = global.Proxy, Promise = global.Promise;
  var Map = global.Map, Set = global.Set, WeakMap = global.WeakMap, WeakSet = global.WeakSet;
  var Date = global.Date, RegExp = global.RegExp, Error = global.Error, TypeError = global.TypeError;
  var ArrayBuffer = global.ArrayBuffer, DataView = global.DataView, Uint8Array = global.Uint8Array;
  var parseInt = global.parseInt, parseFloat = global.parseFloat, isNaN = global.isNaN;
  var ReflectApply = Reflect.apply;
  var uncurryThis = function (fn) { return Function.prototype.call.bind(fn); };
  var ArrayPrototype = Array.prototype, StringPrototype = String.prototype;
  var ArrayPrototypeSlice = uncurryThis(ArrayPrototype.slice);
  var ArrayPrototypeIndexOf = uncurryThis(ArrayPrototype.indexOf);
  var StringPrototypeSlice = uncurryThis(StringPrototype.slice);
  var StringPrototypeIndexOf = uncurryThis(StringPrototype.indexOf);
  var RegExpPrototypeExec = uncurryThis(RegExp.prototype.exec);
  // A method of either a string or an array, by what it is called on.
  var stringOrArray = function (forString, forArray) {
    return function (receiver) {
      return ReflectApply(typeof receiver === 'string' ? forString : forArray, receiver, ArrayPrototypeSlice(arguments, 1));
    };
  };
  var arrayMethod = function (fn) { return function (receiver) { return ReflectApply(fn, receiver, ArrayPrototypeSlice(arguments, 1)); }; };
  var $push = function (list, value) {
    if (arguments.length === 2) { list[list.length] = value; return list.length; }
    return ReflectApply(ArrayPrototype.push, list, ArrayPrototypeSlice(arguments, 1));
  };
  var $pop = uncurryThis(ArrayPrototype.pop);
  var $slice = function (receiver, start, end) {
    return typeof receiver === 'string' ? StringPrototypeSlice(receiver, start, end) : ArrayPrototypeSlice(receiver, start, end);
  };
  var $indexOf = function (receiver, value, from) {
    return typeof receiver === 'string' ? StringPrototypeIndexOf(receiver, value, from) : ArrayPrototypeIndexOf(receiver, value, from);
  };
  var $concat = stringOrArray(StringPrototype.concat, ArrayPrototype.concat);
  var $join = uncurryThis(ArrayPrototype.join);
  var $map = uncurryThis(ArrayPrototype.map);
  var $forEach = uncurryThis(ArrayPrototype.forEach);
  var $splice = arrayMethod(ArrayPrototype.splice);
  var $unshift = arrayMethod(ArrayPrototype.unshift);
  var $lastIndexOf = uncurryThis(ArrayPrototype.lastIndexOf);
  var $replace = uncurryThis(StringPrototype.replace);
  var $split = uncurryThis(StringPrototype.split);
  var $repeat = uncurryThis(StringPrototype.repeat);
  var $padStart = uncurryThis(StringPrototype.padStart);
  var $padEnd = uncurryThis(StringPrototype.padEnd);
  var $charCodeAt = uncurryThis(StringPrototype.charCodeAt);
  var $codePointAt = uncurryThis(StringPrototype.codePointAt);
  var $toFixed = uncurryThis(Number.prototype.toFixed);
  var $exec = RegExpPrototypeExec;
  var $test = function (regexp, text) { return RegExpPrototypeExec(regexp, text) !== null; };
  // Maps and sets whose methods are their own, the browser's.
  var safeCollection = function (Base, names) {
    var proto = Object.create(Base.prototype);
    for (var i = 0; i < names.length; i++) {
      Object.defineProperty(proto, names[i], Object.getOwnPropertyDescriptor(Base.prototype, names[i]));
    }
    return function () { return Object.setPrototypeOf(new Base(), proto); };
  };
  var SafeMap = safeCollection(Map, ['get', 'set', 'has', 'delete', 'clear', 'forEach', 'size']);
  var SafeSet = safeCollection(Set, ['add', 'has', 'delete', 'clear', 'forEach', 'size']);
  var SafeWeakMap = safeCollection(WeakMap, ['get', 'set', 'has', 'delete']);
  var SafeWeakSet = safeCollection(WeakSet, ['add', 'has', 'delete']);
`,hn=String.raw`
var __tutorFormat__ = (function () {
  'use strict';
${Xt}
  // What the runtime tells the console (#87, #92, #121): a promise's state if it
  // saw it settle, a proxy's target, what a Map's or Set's iterator has left,
  // and the clock console.time reads.
  var hooks = { promiseState: null, proxyTarget: null, iteratorItems: null, now: null };
  var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
  var getOwnPropertyNames = Object.getOwnPropertyNames;
  var getOwnPropertySymbols = Object.getOwnPropertySymbols;
  var getPrototypeOf = Object.getPrototypeOf;
  var objectKeys = Object.keys;
  var isArray = Array.isArray;
  var call = Function.prototype.call;
  var uncurry = function (fn) { return call.bind(fn); };
  var hasOwn = uncurry(Object.prototype.hasOwnProperty);
  var isEnumerable = uncurry(Object.prototype.propertyIsEnumerable);
  var objectToString = uncurry(Object.prototype.toString);
  var functionToString = function (f) { return Function.prototype.toString.call(f); };
  var nativeFunctionToString = uncurry(Function.prototype.toString);
  var hasInstance = uncurry(Function.prototype[Symbol.hasInstance]);
  var symbolToString = uncurry(Symbol.prototype.toString);
  var getter = function (proto, key) { return uncurry(getOwnPropertyDescriptor(proto, key).get); };
  var mapSize = getter(Map.prototype, 'size');
  var setSize = getter(Set.prototype, 'size');
  var mapForEach = uncurry(Map.prototype.forEach);
  var setForEach = uncurry(Set.prototype.forEach);
  var weakMapHas = uncurry(WeakMap.prototype.has);
  var weakSetHas = uncurry(WeakSet.prototype.has);
  var dateGetTime = uncurry(Date.prototype.getTime);
  var dateToISOString = uncurry(Date.prototype.toISOString);
  var dateToString = uncurry(Date.prototype.toString);
  var regexpSource = getter(RegExp.prototype, 'source');
  var regexpFlags = getter(RegExp.prototype, 'flags');
  var typedArrayProto = getPrototypeOf(Uint8Array.prototype);
  var typedArrayTag = getter(typedArrayProto, Symbol.toStringTag);
  var typedArrayLength = getter(typedArrayProto, 'length');
  var arrayBufferByteLength = getter(ArrayBuffer.prototype, 'byteLength');
  var dataViewByteLength = getter(DataView.prototype, 'byteLength');
  var numberValueOf = uncurry(Number.prototype.valueOf);
  var stringValueOf = uncurry(String.prototype.valueOf);
  var booleanValueOf = uncurry(Boolean.prototype.valueOf);
  var bigintValueOf = typeof BigInt === 'function' ? uncurry(BigInt.prototype.valueOf) : null;
  var symbolValueOf = uncurry(Symbol.prototype.valueOf);
  var jsonStringify = JSON.stringify;
  var StringCtor = String;
  var NumberCtor = Number;
  var parseIntFn = parseInt;
  var parseFloatFn = parseFloat;
  // Node's builtInObjects: the capitalized globals, taken before the program declares any.
  // The global object's own names before the program ran: printing it shows only the program's (a browser worker has own ones, as postMessage, #87).
  var hostGlobalNames = new SafeSet();
  $forEach(getOwnPropertyNames(global), function (name) { hostGlobalNames.add(name); });
  var builtInObjects = new SafeSet();
  $forEach(getOwnPropertyNames(globalThis), function (name) { if ($test(/^[A-Z][a-zA-Z0-9]+$/, name)) builtInObjects.add(name); });

  function brand(check, v) { try { check(v); return true; } catch (e) { return false; } }
  function isMap(v) { return brand(mapSize, v); }
  function isSet(v) { return brand(setSize, v); }
  function isWeakMap(v) { try { weakMapHas(v, {}); return true; } catch (e) { return false; } }
  function isWeakSet(v) { try { weakSetHas(v, {}); return true; } catch (e) { return false; } }
  function isDate(v) { return brand(dateGetTime, v); }
  function isRegExp(v) { return v !== RegExp.prototype && brand(regexpSource, v); }
  function isTypedArray(v) { return typedArrayTag(v) !== undefined; }
  function isArrayBuffer(v) { return brand(arrayBufferByteLength, v); }
  function isDataView(v) { return brand(dataViewByteLength, v); }
  // Object.prototype.toString's tag, unless that would call a program's Symbol.toStringTag getter.
  function tagOf(v) {
    try {
      for (var p = v; p !== null && p !== undefined; p = getPrototypeOf(p)) {
        var d = getOwnPropertyDescriptor(p, Symbol.toStringTag);
        if (!d) continue;
        if (!('value' in d) && !isNative(d.get)) return '';
        break;
      }
      return $slice(objectToString(v), 8, -1);
    } catch (e) { return ''; }
  }
  function isError(v) { return typeof Error.isError === 'function' ? Error.isError(v) : tagOf(v) === 'Error'; }
  function isPromise(v) { return tagOf(v) === 'Promise'; }
  function isArguments(v) { return tagOf(v) === 'Arguments'; }
  function isNative(fn) {
    try { return $test(/\{\s*\[native code\]\s*\}$/, nativeFunctionToString(fn)); } catch (e) { return false; }
  }

  // A property's value without running the program's code: a data property up
  // the chain, or a built-in getter's result; a program's getter gives undefined.
  function safeGet(obj, key) {
    for (var p = obj; p !== null && p !== undefined; p = getPrototypeOf(p)) {
      var d = getOwnPropertyDescriptor(p, key);
      if (!d) continue;
      if ('value' in d) return d.value;
      if (typeof d.get === 'function' && isNative(d.get)) { try { return d.get.call(obj); } catch (e) { return undefined; } }
      return undefined;
    }
    return undefined;
  }
  function functionName(fn) {
    var d = getOwnPropertyDescriptor(fn, 'name');
    return d && 'value' in d ? d.value : '';
  }

  // ── Strings ──
  var META = [];
  for (var c = 0; c < 32; c++) META[c] = '\\x' + (c < 16 ? '0' : '') + c.toString(16).toUpperCase();
  META[8] = '\\b'; META[9] = '\\t'; META[10] = '\\n'; META[12] = '\\f'; META[13] = '\\r';
  META[39] = "\\'"; META[92] = '\\\\';
  for (var c2 = 127; c2 < 160; c2++) META[c2] = '\\x' + c2.toString(16).toUpperCase();

  // A string as Node quotes it: single quotes, else double, else backticks, escaping what needs it.
  function strEscape(str) {
    var quote = "'";
    if ($indexOf(str, "'") !== -1) {
      if ($indexOf(str, '"') === -1) quote = '"';
      else if ($indexOf(str, '\x60') === -1 && $indexOf(str, '$' + '{') === -1) quote = '\x60';
    }
    var result = '';
    var last = 0;
    for (var i = 0; i < str.length; i++) {
      var point = $charCodeAt(str, i);
      if ((point === 39 && quote === "'") || point === 92 || point < 32 || (point > 126 && point < 160)) {
        result += $slice(str, last, i) + META[point];
        last = i + 1;
      } else if (point >= 0xd800 && point <= 0xdfff) {
        if (point <= 0xdbff && i + 1 < str.length) {
          var next = $charCodeAt(str, i + 1);
          if (next >= 0xdc00 && next <= 0xdfff) { i++; continue; }
        }
        result += $slice(str, last, i) + '\\u' + point.toString(16);
        last = i + 1;
      }
    }
    if (last !== str.length) result += $slice(str, last);
    return quote + result + quote;
  }

  // Columns a string takes in a terminal (wide East Asian characters and emoji count 2, combining marks 0).
  function isFullWidth(code) {
    return code >= 0x1100 && (code <= 0x115f || code === 0x2329 || code === 0x232a ||
      (code >= 0x2e80 && code <= 0x3247 && code !== 0x303f) || (code >= 0x3250 && code <= 0x4dbf) ||
      (code >= 0x4e00 && code <= 0xa4c6) || (code >= 0xa960 && code <= 0xa97c) || (code >= 0xac00 && code <= 0xd7a3) ||
      (code >= 0xf900 && code <= 0xfaff) || (code >= 0xfe10 && code <= 0xfe19) || (code >= 0xfe30 && code <= 0xfe6b) ||
      (code >= 0xff01 && code <= 0xff60) || (code >= 0xffe0 && code <= 0xffe6) || (code >= 0x1b000 && code <= 0x1b001) ||
      (code >= 0x1f200 && code <= 0x1f251) || (code >= 0x1f300 && code <= 0x1f64f) || (code >= 0x1f900 && code <= 0x1f9ff) ||
      (code >= 0x20000 && code <= 0x3fffd));
  }
  function isZeroWidth(code) {
    return code <= 0x1f || (code >= 0x7f && code <= 0x9f) || (code >= 0x300 && code <= 0x36f) ||
      (code >= 0x200b && code <= 0x200f) || (code >= 0x20d0 && code <= 0x20ff) || (code >= 0xfe00 && code <= 0xfe0f) ||
      (code >= 0xfe20 && code <= 0xfe2f) || (code >= 0xe0100 && code <= 0xe01ef);
  }
  function stringWidth(str) {
    var width = 0;
    for (var i = 0; i < str.length; i++) {
      var code = $codePointAt(str, i);
      if (code > 0xffff) i++;
      if (isFullWidth(code)) width += 2;
      else if (!isZeroWidth(code)) width++;
    }
    return width;
  }

  // ── Primitives ──
  function formatNumber(n) { return n === 0 && 1 / n < 0 ? '-0' : StringCtor(n); }
  function formatPrimitive(value, ctx) {
    var type = typeof value;
    if (type === 'string') {
      var trailer = '';
      if (value.length > ctx.maxStringLength) {
        var remaining = value.length - ctx.maxStringLength;
        value = $slice(value, 0, ctx.maxStringLength);
        trailer = '... ' + remaining + ' more character' + (remaining > 1 ? 's' : '');
      }
      if (value.length > 16 && value.length > ctx.breakLength - ctx.indentationLvl - 4) {
        var pieces = $split(value, /(?<=\n)/);
        if (pieces.length > 1) {
          var sep = ' +\n' + $repeat(' ', ctx.indentationLvl + 2);
          return $join($map(pieces, strEscape), sep) + trailer;
        }
      }
      return strEscape(value) + trailer;
    }
    if (type === 'number') return formatNumber(value);
    if (type === 'bigint') return StringCtor(value) + 'n';
    if (type === 'boolean') return StringCtor(value);
    if (type === 'undefined') return 'undefined';
    return symbolToString(value);
  }

  // ── Names and keys ──
  function getConstructorName(obj, ctx, recurseTimes) {
    // The worker's global object prints as a vm context's does under Node: a plain object of the program's globals.
    if (obj === global) return 'Object';
    var firstProto;
    var tmp = obj;
    while (obj) {
      var d = getOwnPropertyDescriptor(obj, 'constructor');
      if (d !== undefined && typeof d.value === 'function' && functionName(d.value) !== '') {
        var match = false;
        try { match = hasInstance(d.value, tmp); } catch (e) { match = false; }
        if (match) return StringCtor(functionName(d.value));
      }
      obj = getPrototypeOf(obj);
      if (firstProto === undefined) firstProto = obj;
    }
    if (firstProto === null) return null;
    var res = tagOf(tmp) || 'Object';
    if (recurseTimes > ctx.depth && ctx.depth !== null) return res + ' <Complex prototype>';
    var protoConstr = getConstructorName(firstProto, ctx, recurseTimes + 1);
    if (protoConstr === null) return res + ' <' + inspect(firstProto, { depth: -1 }) + '>';
    return res + ' <' + protoConstr + '>';
  }

  function getPrefix(constructor, tag, fallback, size) {
    size = size || '';
    if (constructor === null) {
      if (tag !== '' && fallback !== tag) return '[' + fallback + size + ': null prototype] [' + tag + '] ';
      return '[' + fallback + size + ': null prototype] ';
    }
    if (tag !== '' && constructor !== tag) return constructor + size + ' [' + tag + '] ';
    return constructor + size + ' ';
  }

  function getKeys(value, showHidden) {
    if (value === global) {
      var programKeys = [];
      var own = objectKeys(value);
      for (var g = 0; g < own.length; g++) if (!hostGlobalNames.has(own[g])) $push(programKeys, own[g]);
      return programKeys;
    }
    var keys;
    var symbols = getOwnPropertySymbols(value);
    if (showHidden) {
      keys = getOwnPropertyNames(value);
      if (symbols.length !== 0) keys = $concat(keys, symbols);
    } else {
      keys = objectKeys(value);
      for (var i = 0; i < symbols.length; i++) if (isEnumerable(value, symbols[i])) $push(keys, symbols[i]);
    }
    return keys;
  }

  function isIndex(key) { return $test(/^(0|[1-9][0-9]*)$/, key) && +key <= 4294967294; }
  function getOwnNonIndexProperties(value, showHidden) {
    var names = showHidden ? getOwnPropertyNames(value) : objectKeys(value);
    var out = [];
    for (var i = 0; i < names.length; i++) if (!isIndex(names[i])) $push(out, names[i]);
    var symbols = getOwnPropertySymbols(value);
    for (var j = 0; j < symbols.length; j++) if (showHidden || isEnumerable(value, symbols[j])) $push(out, symbols[j]);
    return out;
  }

  function toStringTag(ctx, value) {
    if (value === global) return '';
    var tag;
    // The program's getter, if it has one, runs as Node runs it, and one that throws gives no tag.
    try { tag = ctx.safe ? safeGet(value, Symbol.toStringTag) : value[Symbol.toStringTag]; } catch (e) { return ''; }
    if (typeof tag !== 'string') return '';
    // Only list the tag if it isn't an own enumerable property, which is printed anyway.
    if (tag !== '' && isEnumerable(value, Symbol.toStringTag)) return '';
    return tag;
  }

  // ── Objects ──
  var kObjectType = 0;
  var kArrayType = 1;
  var kArrayExtrasType = 2;
  // An error's stack frames: Node prints them, JSTutor can't (they would point into instrumented code). They take part in the layout as one line, removed at the end.
  var FRAME = '    at ';

  function formatValue(ctx, value, recurseTimes, typedArray) {
    if (typeof value !== 'object' && typeof value !== 'function') return formatPrimitive(value, ctx);
    if (value === null) return 'null';
    // A proxy prints as its target, as Node prints it (showProxy off), running none of its traps.
    while (hooks.proxyTarget !== null) {
      var target = hooks.proxyTarget(value);
      if (target === undefined) break;
      if (target === null) return '<Revoked Proxy>';
      value = target;
    }
    if ($indexOf(ctx.seen, value) !== -1) {
      var index = 1;
      if (ctx.circular === undefined) {
        ctx.circular = new SafeMap();
        ctx.circular.set(value, index);
      } else {
        index = ctx.circular.get(value);
        if (index === undefined) {
          index = ctx.circular.size + 1;
          ctx.circular.set(value, index);
        }
      }
      return '[Circular *' + index + ']';
    }
    return formatRaw(ctx, value, recurseTimes, typedArray);
  }

  function formatRaw(ctx, value, recurseTimes, typedArray) {
    var keys;
    var constructor = getConstructorName(value, ctx, recurseTimes);
    var tag = toStringTag(ctx, value);
    // A class whose name already says the tag (CountingMap, MapX; not Maps or Map2) isn't tagged again.
    if (tag !== '' && constructor !== null && constructor !== tag) {
      for (var at = $indexOf(constructor, tag); at !== -1; at = $indexOf(constructor, tag, at + 1)) {
        var after = constructor.charAt(at + tag.length);
        if (after === '' || (after >= 'A' && after <= 'Z')) { tag = ''; break; }
      }
    }
    var base = '';
    var formatter = function () { return []; };
    var braces;
    var noIterator = true;
    var extrasType = kObjectType;
    var hasIterator = false;
    var iterator;
    try { hasIterator = Symbol.iterator in value; } catch (e) { hasIterator = false; }
    if (hasIterator || constructor === null) {
      noIterator = false;
      if (isArray(value)) {
        var prefix = (constructor !== 'Array' || tag !== '') ? getPrefix(constructor, tag, 'Array', '(' + value.length + ')') : '';
        keys = getOwnNonIndexProperties(value, ctx.showHidden);
        braces = [prefix + '[', ']'];
        if (value.length === 0 && keys.length === 0) return braces[0] + ']';
        extrasType = kArrayExtrasType;
        formatter = formatArray;
      } else if (isSet(value)) {
        var size = setSize(value);
        var setPrefix = getPrefix(constructor, tag, 'Set', '(' + size + ')');
        keys = getKeys(value, ctx.showHidden);
        formatter = formatSet;
        if (size === 0 && keys.length === 0) return setPrefix + '{}';
        braces = [setPrefix + '{', '}'];
      } else if (isMap(value)) {
        var msize = mapSize(value);
        var mapPrefix = getPrefix(constructor, tag, 'Map', '(' + msize + ')');
        keys = getKeys(value, ctx.showHidden);
        formatter = formatMap;
        if (msize === 0 && keys.length === 0) return mapPrefix + '{}';
        braces = [mapPrefix + '{', '}'];
      } else if (isTypedArray(value)) {
        keys = getOwnNonIndexProperties(value, ctx.showHidden);
        var fallback = '';
        if (constructor === null) fallback = typedArrayTag(value);
        var tlen = typedArrayLength(value);
        var tprefix = getPrefix(constructor, tag, fallback, '(' + tlen + ')');
        braces = [tprefix + '[', ']'];
        if (tlen === 0 && keys.length === 0 && !ctx.showHidden) return braces[0] + ']';
        formatter = formatTypedArray;
        extrasType = kArrayExtrasType;
      } else if (hooks.iteratorItems !== null && (iterator = hooks.iteratorItems(value)) !== undefined) {
        keys = getKeys(value, ctx.showHidden);
        var kind = iterator.type + ' Iterator';
        if (tag !== kind) kind = (tag !== '' ? tag + '] [' : '') + kind;
        braces = ['[' + (iterator.entries ? $replace(kind, / Iterator$/, ' Entries') : kind) + '] {', '}'];
        formatter = function (ctx, value, recurseTimes) { return formatIteratorItems(ctx, iterator, recurseTimes); };
      } else if (tag === 'Map Iterator' || tag === 'Set Iterator') {
        keys = getKeys(value, ctx.showHidden);
        braces = ['[' + tag + '] {', '}'];
        formatter = function () { return ['<items unknown>']; };
      } else {
        noIterator = true;
      }
    }
    if (noIterator) {
      keys = getKeys(value, ctx.showHidden);
      braces = ['{', '}'];
      if (typeof value === 'function') {
        base = getFunctionBase(value, constructor, tag);
        if (keys.length === 0) return base;
      } else if (constructor === 'Object') {
        if (isArguments(value)) braces[0] = '[Arguments] {';
        else if (tag !== '') braces[0] = getPrefix(constructor, tag, 'Object') + '{';
        if (keys.length === 0) return braces[0] + '}';
      } else if (isRegExp(value)) {
        base = '/' + regexpSource(value) + '/' + regexpFlags(value);
        var rprefix = getPrefix(constructor, tag, 'RegExp');
        if (rprefix !== 'RegExp ') base = rprefix + base;
        if (keys.length === 0 || (recurseTimes > ctx.depth && ctx.depth !== null)) return base;
      } else if (isDate(value)) {
        base = isNaN(dateGetTime(value)) ? dateToString(value) : dateToISOString(value);
        var dprefix = getPrefix(constructor, tag, 'Date');
        if (dprefix !== 'Date ') base = dprefix + base;
        if (keys.length === 0) return base;
      } else if (isError(value)) {
        base = formatError(value, constructor, tag, ctx, keys);
        if (keys.length === 0) return base;
      } else if (isArrayBuffer(value)) {
        var aprefix = getPrefix(constructor, tag, 'ArrayBuffer');
        if (typedArray === undefined) formatter = formatArrayBuffer;
        else if (keys.length === 0) return aprefix + '{ byteLength: ' + formatNumber(arrayBufferByteLength(value)) + ' }';
        braces[0] = aprefix + '{';
        $unshift(keys, 'byteLength');
      } else if (isDataView(value)) {
        braces[0] = getPrefix(constructor, tag, 'DataView') + '{';
        $unshift(keys, 'byteLength', 'byteOffset', 'buffer');
      } else if (isPromise(value)) {
        braces[0] = getPrefix(constructor, tag, 'Promise') + '{';
        formatter = formatPromise;
      } else if (isWeakSet(value)) {
        braces[0] = getPrefix(constructor, tag, 'WeakSet') + '{';
        formatter = function () { return ['<items unknown>']; };
      } else if (isWeakMap(value)) {
        braces[0] = getPrefix(constructor, tag, 'WeakMap') + '{';
        formatter = function () { return ['<items unknown>']; };
      } else if (isBoxed(value)) {
        base = getBoxedBase(value, ctx, keys, constructor, tag);
        if (keys.length === 0) return base;
      } else {
        if (keys.length === 0) return getPrefix(constructor, tag, 'Object') + '{}';
        braces[0] = getPrefix(constructor, tag, 'Object') + '{';
      }
    }
    if (recurseTimes > ctx.depth && ctx.depth !== null) {
      var name = $slice(getPrefix(constructor, tag, 'Object'), 0, -1);
      if (constructor !== null) name = '[' + name + ']';
      return name;
    }
    recurseTimes += 1;
    $push(ctx.seen, value);
    ctx.currentDepth = recurseTimes;
    var output;
    try {
      output = formatter(ctx, value, recurseTimes);
      for (var i = 0; i < keys.length; i++) $push(output, formatProperty(ctx, value, recurseTimes, keys[i], extrasType));
    } catch (err) {
      $pop(ctx.seen);
      return '[' + (constructor || 'Object') + ': Inspection interrupted]';
    }
    if (ctx.circular !== undefined) {
      var index = ctx.circular.get(value);
      if (index !== undefined) {
        var reference = '<ref *' + index + '>';
        base = base === '' ? reference : reference + ' ' + base;
      }
    }
    $pop(ctx.seen);
    return reduceToSingleString(ctx, output, base, braces, extrasType, recurseTimes, value);
  }

  function getFunctionBase(value, constructor, tag) {
    var stringified = '';
    try { stringified = functionToString(value); } catch (e) { stringified = ''; }
    if ($slice(stringified, 0, 5) === 'class' && $slice(stringified, -1) === '}') {
      var slice = $slice(stringified, 5, -1);
      var bracketIndex = $indexOf(slice, '{');
      if (bracketIndex !== -1 && ($indexOf($slice(slice, 0, bracketIndex), '(') === -1 ||
          $test(/^\s*(?:[^{]*?\s)?extends\s/, $replace(slice, /(\/\/.*?\n)|(\/\*(.|\n)*?\*\/)/g, '')))) {
        return getClassBase(value, constructor, tag);
      }
    }
    var type = 'Function';
    var fnTag = tagOf(value);
    if (fnTag === 'GeneratorFunction') type = 'GeneratorFunction';
    else if (fnTag === 'AsyncFunction') type = 'AsyncFunction';
    else if (fnTag === 'AsyncGeneratorFunction') type = 'AsyncGeneratorFunction';
    var base = '[' + type;
    if (constructor === null) base += ' (null prototype)';
    var name = functionName(value);
    if (name === '') base += ' (anonymous)';
    else base += ': ' + name;
    base += ']';
    if (constructor !== type && constructor !== null) base += ' ' + constructor;
    if (tag !== '' && constructor !== tag) base += ' [' + tag + ']';
    return base;
  }

  function getClassBase(value, constructor, tag) {
    var name = (hasOwn(value, 'name') && functionName(value)) || '(anonymous)';
    var base = 'class ' + name;
    if (constructor !== 'Function' && constructor !== null) base += ' [' + constructor + ']';
    if (tag !== '' && constructor !== tag) base += ' [' + tag + ']';
    if (constructor !== null) {
      var superName = functionName(getPrototypeOf(value) || {});
      if (superName) base += ' extends ' + superName;
    } else {
      base += ' extends [null prototype]';
    }
    return '[' + base + ']';
  }

  function isBoxed(v) {
    return brand(numberValueOf, v) || brand(stringValueOf, v) || brand(booleanValueOf, v) ||
      (bigintValueOf !== null && brand(bigintValueOf, v)) || brand(symbolValueOf, v);
  }
  function getBoxedBase(value, ctx, keys, constructor, tag) {
    var fn;
    var type;
    if (brand(numberValueOf, value)) { fn = numberValueOf; type = 'Number'; }
    else if (brand(stringValueOf, value)) { fn = stringValueOf; type = 'String'; $splice(keys, 0, stringValueOf(value).length); }
    else if (brand(booleanValueOf, value)) { fn = booleanValueOf; type = 'Boolean'; }
    else if (bigintValueOf !== null && brand(bigintValueOf, value)) { fn = bigintValueOf; type = 'BigInt'; }
    else { fn = symbolValueOf; type = 'Symbol'; }
    var base = '[' + type;
    if (type !== constructor) base += constructor === null ? ' (null prototype)' : ' (' + constructor + ')';
    base += ': ' + formatPrimitive(fn(value), { maxStringLength: Infinity, breakLength: Infinity, indentationLvl: 0 }) + ']';
    if (tag !== '' && tag !== constructor) base += ' [' + tag + ']';
    return base;
  }

  // Error.prototype.toString, from data properties: what V8's stack starts with.
  function errorHeader(err) {
    var name = safeGet(err, 'name');
    var message = safeGet(err, 'message');
    name = name === undefined ? 'Error' : StringCtor(name);
    message = message === undefined ? '' : StringCtor(message);
    if (name === '') return message;
    if (message === '') return name;
    return name + ': ' + message;
  }

  function formatError(err, constructor, tag, ctx, keys) {
    var nameValue = safeGet(err, 'name');
    var name = nameValue != null ? StringCtor(nameValue) : 'Error';
    // An error with no stack frames (one V8 made in a callback, as Promise.any's AggregateError) is bracketed, as Node prints it.
    var stack = errorHeader(err) + (hasStackFrames(err) ? '\n' + FRAME : '');
    // Node leaves out name, message and stack when the stack already shows them.
    $forEach(['name', 'message', 'stack'], function (key) {
      var index = $indexOf(keys, key);
      if (index !== -1) {
        var v = safeGet(err, key);
        if (typeof v !== 'string' || $indexOf(stack, v) !== -1) $splice(keys, index, 1);
      }
    });
    if ('cause' in err && $indexOf(keys, 'cause') === -1) $push(keys, 'cause');
    if (isArray(safeGet(err, 'errors')) && $indexOf(keys, 'errors') === -1) $push(keys, 'errors');
    stack = improveStack(stack, constructor, name, tag);
    var message = safeGet(err, 'message');
    var pos = (message && $indexOf(stack, message)) || -1;
    if (pos !== -1) pos += message.length;
    if ($indexOf(stack, '\n    at', pos) === -1) stack = '[' + stack + ']';
    if (ctx.indentationLvl !== 0) stack = $replace(stack, /\n/g, '\n' + $repeat(' ', ctx.indentationLvl));
    return stack;
  }

  // Whether the error's stack names a frame: V8's ("    at "), or another browser's ("f@file:1:2").
  function hasStackFrames(err) {
    var stack = safeGet(err, 'stack');
    if (typeof stack !== 'string') return true;
    return $indexOf(stack, '\n    at ') !== -1 || $test(/@[^\n]*:\d+:\d+/, stack);
  }

  function improveStack(stack, constructor, name, tag) {
    var len = name.length;
    if (constructor === null || ($slice(name, -5) === 'Error' && $slice(stack, 0, len) === name &&
        (stack.length === len || stack[len] === ':' || stack[len] === '\n'))) {
      var fallback = 'Error';
      if (constructor === null) {
        var start = $exec(/^([A-Z][a-z_ A-Z0-9[\]()-]+)(?::|\n\s+at)/, stack) || $exec(/^([a-z_A-Z0-9-]*Error)$/, stack);
        fallback = (start && start[1]) || '';
        len = fallback.length;
        fallback = fallback || 'Error';
      }
      var prototype = $slice(getPrefix(constructor, tag, fallback), 0, -1);
      if (name !== prototype) {
        if ($indexOf(prototype, name) !== -1) {
          if (len === 0) stack = prototype + ': ' + stack;
          else stack = prototype + $slice(stack, len);
        } else {
          stack = prototype + ' [' + name + ']' + $slice(stack, len);
        }
      }
    }
    return stack;
  }

  function formatArray(ctx, value, recurseTimes) {
    var valLen = value.length;
    var len = Math.min(Math.max(0, ctx.maxArrayLength), valLen);
    var remaining = valLen - len;
    var output = [];
    for (var i = 0; i < len; i++) {
      if (!hasOwn(value, i)) return formatSpecialArray(ctx, value, recurseTimes, len, output, i);
      $push(output, formatProperty(ctx, value, recurseTimes, i, kArrayType));
    }
    if (remaining > 0) $push(output, remainingText(remaining));
    return output;
  }
  function remainingText(remaining) { return '... ' + remaining + ' more item' + (remaining > 1 ? 's' : ''); }

  function formatSpecialArray(ctx, value, recurseTimes, maxLength, output, i) {
    var keys = objectKeys(value);
    var index = i;
    for (; i < keys.length && output.length < maxLength; i++) {
      var key = keys[i];
      var tmp = +key;
      if (tmp > 4294967294) break;
      if (StringCtor(index) !== key) {
        if (!$test(/^(0|[1-9][0-9]*)$/, key)) break;
        var emptyItems = tmp - index;
        $push(output, '<' + emptyItems + ' empty item' + (emptyItems > 1 ? 's' : '') + '>');
        index = tmp;
        if (output.length === maxLength) break;
      }
      $push(output, formatProperty(ctx, value, recurseTimes, key, kArrayType));
      index++;
    }
    var remaining = value.length - index;
    if (output.length !== maxLength) {
      if (remaining > 0) $push(output, '<' + remaining + ' empty item' + (remaining > 1 ? 's' : '') + '>');
    } else if (remaining > 0) {
      $push(output, remainingText(remaining));
    }
    return output;
  }

  function formatTypedArray(ctx, value) {
    var length = typedArrayLength(value);
    var maxLength = Math.min(Math.max(0, ctx.maxArrayLength), length);
    var remaining = length - maxLength;
    var output = [];
    for (var i = 0; i < maxLength; ++i) {
      var v = value[i];
      $push(output, typeof v === 'number' ? formatNumber(v) : StringCtor(v) + 'n');
    }
    if (remaining > 0) $push(output, remainingText(remaining));
    return output;
  }

  function formatArrayBuffer(ctx, value) {
    var bytes = new Uint8Array(value);
    var hex = [];
    var n = Math.min(ctx.maxArrayLength, bytes.length);
    for (var i = 0; i < n; i++) $push(hex, (bytes[i] < 16 ? '0' : '') + bytes[i].toString(16));
    var str = $join(hex, ' ');
    var remaining = bytes.length - ctx.maxArrayLength;
    if (remaining > 0) str += ' ... ' + remaining + ' more byte' + (remaining > 1 ? 's' : '');
    return ['[Uint8Contents]: <' + str + '>'];
  }

  function formatSet(ctx, value, recurseTimes) {
    var length = setSize(value);
    var maxLength = Math.min(Math.max(0, ctx.maxArrayLength), length);
    var remaining = length - maxLength;
    var output = [];
    ctx.indentationLvl += 2;
    var i = 0;
    setForEach(value, function (v) {
      if (i >= maxLength) return;
      $push(output, formatValue(ctx, v, recurseTimes));
      i++;
    });
    if (remaining > 0) $push(output, remainingText(remaining));
    ctx.indentationLvl -= 2;
    return output;
  }

  function formatMap(ctx, value, recurseTimes) {
    var length = mapSize(value);
    var maxLength = Math.min(Math.max(0, ctx.maxArrayLength), length);
    var remaining = length - maxLength;
    var output = [];
    ctx.indentationLvl += 2;
    var i = 0;
    mapForEach(value, function (v, k) {
      if (i >= maxLength) return;
      $push(output, formatValue(ctx, k, recurseTimes) + ' => ' + formatValue(ctx, v, recurseTimes));
      i++;
    });
    if (remaining > 0) $push(output, remainingText(remaining));
    ctx.indentationLvl -= 2;
    return output;
  }

  function formatIteratorItems(ctx, iterator, recurseTimes) {
    var items = iterator.items;
    var maxLength = Math.min(Math.max(0, ctx.maxArrayLength), items.length);
    var output = [];
    ctx.indentationLvl += 2;
    for (var i = 0; i < maxLength; i++) {
      $push(output, !iterator.entries ? formatValue(ctx, items[i], recurseTimes) : reduceToSingleString(
        ctx, [formatValue(ctx, items[i][0], recurseTimes), formatValue(ctx, items[i][1], recurseTimes)],
        '', ['[', ']'], kArrayExtrasType, recurseTimes));
    }
    ctx.indentationLvl -= 2;
    if (items.length > maxLength) $push(output, remainingText(items.length - maxLength));
    return output;
  }

  function formatPromise(ctx, value, recurseTimes) {
    var state = hooks.promiseState !== null ? hooks.promiseState(value) : undefined;
    if (!state) return ['<pending>'];
    ctx.indentationLvl += 2;
    var str = formatValue(ctx, state.value, recurseTimes);
    ctx.indentationLvl -= 2;
    return [state.rejected ? '<rejected> ' + str : str];
  }

  function formatProperty(ctx, value, recurseTimes, key, type) {
    var name;
    var str;
    // (A key with no own property is one Node adds, like an ArrayBuffer's byteLength: shown as hidden.)
    var desc = getOwnPropertyDescriptor(value, key) || { value: value[key], enumerable: false };
    if (desc.value !== undefined) {
      ctx.indentationLvl += 2;
      str = formatValue(ctx, desc.value, recurseTimes);
      ctx.indentationLvl -= 2;
    } else if (desc.get !== undefined) {
      str = desc.set !== undefined ? '[Getter/Setter]' : '[Getter]';
    } else if (desc.set !== undefined) {
      str = '[Setter]';
    } else {
      str = 'undefined';
    }
    if (type === kArrayType) return str;
    if (typeof key === 'symbol') {
      name = $replace(symbolToString(key), /[\x00-\x1f\x27\x5c\x7f-\x9f]/g, function (ch) { return META[$charCodeAt(ch, 0)]; });
    } else if (key === '__proto__') {
      name = "['__proto__']";
    } else if (desc.enumerable === false) {
      name = '[' + $replace(key, /[\x00-\x1f\x27\x5c\x7f-\x9f]/g, function (ch) { return META[$charCodeAt(ch, 0)]; }) + ']';
    } else if ($test(/^[a-zA-Z_][a-zA-Z_0-9]*$/, key)) {
      name = key;
    } else {
      name = strEscape(key);
    }
    return name + ': ' + str;
  }

  function groupArrayElements(ctx, output, value) {
    var totalLength = 0;
    var maxLength = 0;
    var i = 0;
    var outputLength = output.length;
    if (ctx.maxArrayLength < output.length) outputLength--;
    var separatorSpace = 2;
    var dataLen = new Array(outputLength);
    for (; i < outputLength; i++) {
      var len = stringWidth(output[i]);
      dataLen[i] = len;
      totalLength += len + separatorSpace;
      if (maxLength < len) maxLength = len;
    }
    var actualMax = maxLength + separatorSpace;
    if (actualMax * 3 + ctx.indentationLvl < ctx.breakLength &&
        (totalLength / actualMax > 5 || maxLength <= 6)) {
      var approxCharHeights = 2.5;
      var averageBias = Math.sqrt(actualMax - totalLength / output.length);
      var biasedMax = Math.max(actualMax - 3 - averageBias, 1);
      var columns = Math.min(
        Math.round(Math.sqrt(approxCharHeights * biasedMax * outputLength) / biasedMax),
        Math.floor((ctx.breakLength - ctx.indentationLvl) / actualMax),
        ctx.compact * 4,
        15
      );
      if (columns <= 1) return output;
      var tmp = [];
      var maxLineLength = [];
      for (var col = 0; col < columns; col++) {
        var lineLength = 0;
        for (var j = col; j < output.length; j += columns) if (dataLen[j] > lineLength) lineLength = dataLen[j];
        $push(maxLineLength, lineLength + separatorSpace);
      }
      var padStart = true;
      if (value !== undefined) {
        for (var k = 0; k < output.length; k++) {
          var d = getOwnPropertyDescriptor(value, k);
          var item = d && 'value' in d ? d.value : undefined;
          if (typeof item !== 'number' && typeof item !== 'bigint') { padStart = false; break; }
        }
      }
      for (var row = 0; row < outputLength; row += columns) {
        var max = Math.min(row + columns, outputLength);
        var str = '';
        var m = row;
        for (; m < max - 1; m++) {
          var padding = maxLineLength[m - row] + output[m].length - dataLen[m];
          str += padStart ? $padStart((output[m] + ', '), padding, ' ') : $padEnd((output[m] + ', '), padding, ' ');
        }
        if (padStart) {
          var lastPadding = maxLineLength[m - row] + output[m].length - dataLen[m] - separatorSpace;
          str += $padStart(output[m], lastPadding, ' ');
        } else {
          str += output[m];
        }
        $push(tmp, str);
      }
      if (ctx.maxArrayLength < output.length) $push(tmp, output[outputLength]);
      output = tmp;
    }
    return output;
  }

  function isBelowBreakLength(ctx, output, start, base) {
    var totalLength = output.length + start;
    if (totalLength + output.length > ctx.breakLength) return false;
    for (var i = 0; i < output.length; i++) {
      totalLength += output[i].length;
      if (totalLength > ctx.breakLength) return false;
    }
    return base === '' || $indexOf(base, '\n') === -1;
  }

  function reduceToSingleString(ctx, output, base, braces, extrasType, recurseTimes, value) {
    var entries = output.length;
    if (extrasType === kArrayExtrasType && entries > 6) output = groupArrayElements(ctx, output, value);
    if (ctx.currentDepth - recurseTimes < ctx.compact && entries === output.length) {
      var start = output.length + ctx.indentationLvl + braces[0].length + base.length + 10;
      if (isBelowBreakLength(ctx, output, start, base)) {
        var joined = $join(output, ', ');
        if ($indexOf(joined, '\n') === -1) return (base ? base + ' ' : '') + braces[0] + ' ' + joined + ' ' + braces[1];
      }
    }
    var indentation = '\n' + $repeat(' ', ctx.indentationLvl);
    return (base ? base + ' ' : '') + braces[0] + indentation + '  ' + $join(output, ',' + indentation + '  ') + indentation + braces[1];
  }

  // ── Entry points ──
  function inspect(value, opts) {
    opts = opts || {};
    var ctx = {
      seen: [],
      indentationLvl: 0,
      currentDepth: 0,
      circular: undefined,
      depth: opts.depth === undefined ? 2 : opts.depth,
      showHidden: !!opts.showHidden,
      maxArrayLength: opts.maxArrayLength === undefined ? 100 : (opts.maxArrayLength === null ? Infinity : opts.maxArrayLength),
      maxStringLength: opts.maxStringLength === undefined ? 10000 : (opts.maxStringLength === null ? Infinity : opts.maxStringLength),
      breakLength: opts.breakLength === undefined ? 80 : opts.breakLength,
      compact: 3,
      safe: opts.safe === true, // run none of the program's code: an uncaught value, printed once the run has ended
    };
    if (ctx.depth === Infinity) ctx.depth = null;
    var text;
    try {
      text = formatValue(ctx, value, 0);
    } catch (e) {
      text = '[object]';
    }
    return $indexOf(text, '') === -1 ? text : $replace(text, /\n *at /g, '');
  }

  // For %s, whether an object is inspected (true) or printed by String() (false): String() when the program gave it a toString or Symbol.toPrimitive of its own.
  function isBuiltInOwner(owner) {
    var d = getOwnPropertyDescriptor(owner, 'constructor');
    return d !== undefined && typeof d.value === 'function' && builtInObjects.has(functionName(d.value));
  }
  function hasBuiltInToString(value) {
    for (var p = value; p !== null; p = getPrototypeOf(p)) {
      if (hasOwn(p, Symbol.toPrimitive)) { if (!isBuiltInOwner(p)) return false; break; }
    }
    var toStr;
    try { toStr = value.toString; } catch (e) { return true; }
    if (typeof toStr !== 'function') return true;
    if (hasOwn(value, 'toString')) return false;
    var pointer = value;
    do { pointer = getPrototypeOf(pointer); } while (pointer !== null && !hasOwn(pointer, 'toString'));
    if (pointer === null) return true;
    return isBuiltInOwner(pointer);
  }

  function tryStringify(arg) {
    try { return jsonStringify(arg); } catch (err) {
      if (err && $test(/circular/i, StringCtor(err.message))) return '[Circular]';
      throw err;
    }
  }

  // util.format: printf-style substitutions in a first string argument, then the rest, inspected and joined by spaces.
  function formatArgs(args, inspectOptions) {
    var first = args[0];
    var a = 0;
    var str = '';
    var join = '';
    if (typeof first === 'string') {
      if (args.length === 1) return first;
      var tempStr;
      var lastPos = 0;
      for (var i = 0; i < first.length - 1; i++) {
        if ($charCodeAt(first, i) === 37) {
          var nextChar = $charCodeAt(first, ++i);
          if (a + 1 !== args.length) {
            switch (nextChar) {
              case 115: {
                var tempArg = args[++a];
                if (typeof tempArg === 'number') tempStr = formatNumber(tempArg);
                else if (typeof tempArg === 'bigint') tempStr = StringCtor(tempArg) + 'n';
                else if (typeof tempArg !== 'object' || tempArg === null || !hasBuiltInToString(tempArg)) tempStr = StringCtor(tempArg);
                else tempStr = inspect(tempArg, { depth: 0 });
                break;
              }
              case 106:
                tempStr = tryStringify(args[++a]);
                break;
              case 100: {
                var tempNum = args[++a];
                if (typeof tempNum === 'bigint') tempStr = StringCtor(tempNum) + 'n';
                else if (typeof tempNum === 'symbol') tempStr = 'NaN';
                else tempStr = formatNumber(NumberCtor(tempNum));
                break;
              }
              case 79:
                tempStr = inspect(args[++a], inspectOptions);
                break;
              case 111:
                tempStr = inspect(args[++a], { showHidden: true, depth: 4 });
                break;
              case 105: {
                var tempInteger = args[++a];
                if (typeof tempInteger === 'bigint') tempStr = StringCtor(tempInteger) + 'n';
                else if (typeof tempInteger === 'symbol') tempStr = 'NaN';
                else tempStr = formatNumber(parseIntFn(tempInteger));
                break;
              }
              case 102: {
                var tempFloat = args[++a];
                if (typeof tempFloat === 'symbol') tempStr = 'NaN';
                else tempStr = formatNumber(parseFloatFn(tempFloat));
                break;
              }
              case 99:
                a += 1;
                tempStr = '';
                break;
              case 37:
                str += $slice(first, lastPos, i);
                lastPos = i + 1;
                continue;
              default:
                continue;
            }
            if (lastPos !== i - 1) str += $slice(first, lastPos, i - 1);
            str += tempStr;
            lastPos = i + 1;
          } else if (nextChar === 37) {
            str += $slice(first, lastPos, i);
            lastPos = i + 1;
          }
        }
      }
      if (lastPos !== 0) {
        a++;
        join = ' ';
        if (lastPos < first.length) str += $slice(first, lastPos);
      }
    }
    while (a < args.length) {
      var value = args[a];
      str += join;
      str += typeof value !== 'string' ? inspect(value, inspectOptions) : value;
      join = ' ';
      a++;
    }
    return str;
  }

  // ── console.table (Node 24's cli_table: left-aligned cells) ──
  function renderRow(row, columnWidths) {
    var out = '│ ';
    for (var i = 0; i < row.length; i++) {
      var cell = row[i];
      out += cell + $repeat(' ', columnWidths[i] - stringWidth(cell));
      if (i !== row.length - 1) out += ' │ ';
    }
    return out + ' │';
  }
  function renderTable(head, columns) {
    var rows = [];
    var columnWidths = $map(head, stringWidth);
    var longestColumn = Math.max.apply(null, $map(columns, function (a) { return a.length; }));
    for (var i = 0; i < head.length; i++) {
      var column = columns[i];
      for (var j = 0; j < longestColumn; j++) {
        if (rows[j] === undefined) rows[j] = [];
        var value = rows[j][i] = hasOwn(column, j) ? column[j] : '';
        columnWidths[i] = Math.max(columnWidths[i] || 0, stringWidth(value));
      }
    }
    var divider = $map(columnWidths, function (w) { return $repeat('─', w + 2); });
    var result = '┌' + $join(divider, '┬') + '┐\n' + renderRow(head, columnWidths) + '\n' + '├' + $join(divider, '┼') + '┤\n';
    for (var r = 0; r < rows.length; r++) result += renderRow(rows[r], columnWidths) + '\n';
    return result + '└' + $join(divider, '┴') + '┘';
  }
  function tableText(tabularData, properties) {
    var _inspect = function (v) {
      var depth = v !== null && typeof v === 'object' && !isArray(v) && objectKeys(v).length > 2 ? -1 : 0;
      return inspect(v, { depth: depth, maxArrayLength: 3, breakLength: Infinity });
    };
    var getIndexArray = function (length) { var out = []; for (var i = 0; i < length; i++) $push(out, _inspect(i)); return out; };
    var iterator = hooks.iteratorItems !== null ? hooks.iteratorItems(tabularData) : undefined;
    if (iterator !== undefined && !(iterator.entries && iterator.type === 'Map')) {
      var items = [];
      $forEach(iterator.items, function (item) {
        if (iterator.entries) $push(items, _inspect(item[0]), _inspect(item[1])); // a Set's entries, as Node lists them
        else $push(items, _inspect(item));
      });
      return renderTable(['(iteration index)', 'Values'], [getIndexArray(items.length), items]);
    }
    if (iterator !== undefined || isMap(tabularData)) {
      var keys = [];
      var values = [];
      if (iterator !== undefined) $forEach(iterator.items, function (item) { $push(keys, _inspect(item[0])); $push(values, _inspect(item[1])); });
      else mapForEach(tabularData, function (v, k) { $push(keys, _inspect(k)); $push(values, _inspect(v)); });
      return renderTable(['(iteration index)', 'Key', 'Values'], [getIndexArray(keys.length), keys, values]);
    }
    if (isSet(tabularData)) {
      var setValues = [];
      setForEach(tabularData, function (v) { $push(setValues, _inspect(v)); });
      return renderTable(['(iteration index)', 'Values'], [getIndexArray(setValues.length), setValues]);
    }
    var map = Object.create(null);
    var hasPrimitives = false;
    var valuesKeyArray = [];
    var indexKeyArray = objectKeys(tabularData);
    for (var i = 0; i < indexKeyArray.length; i++) {
      var item = tabularData[indexKeyArray[i]];
      var primitive = item === null || (typeof item !== 'function' && typeof item !== 'object');
      if (properties === undefined && primitive) {
        hasPrimitives = true;
        valuesKeyArray[i] = _inspect(item);
      } else {
        var itemKeys = properties || objectKeys(item);
        for (var k = 0; k < itemKeys.length; k++) {
          var key = itemKeys[k];
          if (map[key] === undefined) map[key] = [];
          if ((primitive && properties) || !hasOwn(item, key)) map[key][i] = '';
          else map[key][i] = _inspect(item[key]);
        }
      }
    }
    var head = objectKeys(map);
    var columns = $map(head, function (key) { return map[key]; });
    if (hasPrimitives) { $push(head, 'Values'); $push(columns, valuesKeyArray); }
    $unshift(head, '(index)');
    $unshift(columns, indexKeyArray);
    return renderTable(head, columns);
  }

  // console.time's elapsed time, as Node formats it.
  function formatTime(ms) {
    var hours = 0;
    var minutes = 0;
    var seconds = 0;
    if (ms >= 1000) {
      if (ms >= 60000) {
        if (ms >= 3600000) { hours = Math.floor(ms / 3600000); ms = ms % 3600000; }
        minutes = Math.floor(ms / 60000);
        ms = ms % 60000;
      }
      seconds = ms / 1000;
    }
    var pad = function (v) { return $slice(('0' + v), -2); };
    if (hours !== 0 || minutes !== 0) {
      var parts = $split($toFixed(seconds, 3), '.');
      var res = hours !== 0 ? hours + ':' + pad(minutes) : minutes;
      return res + ':' + pad(parts[0]) + '.' + parts[1] + ' (' + (hours !== 0 ? 'h:m' : '') + 'm:ss.mmm)';
    }
    if (seconds !== 0) return $toFixed(seconds, 3) + 's';
    return NumberCtor($toFixed(ms, 3)) + 'ms';
  }

  // The console the program sees: each method writes its text through write(stream, text), as Node's Console does.
  function makeConsole(write) {
    var groupIndent = '';
    var counts = new SafeMap();
    var timers = new SafeMap();
    var hostNow = typeof performance !== 'undefined' && performance.now ? uncurryThis(performance.now) : null;
    var now = function () { return hooks.now !== null ? hooks.now() : hostNow !== null ? hostNow(performance) : Date.now(); };
    var out = function (stream, text) {
      if (groupIndent.length !== 0) text = groupIndent + $replace(text, /\n/g, '\n' + groupIndent);
      write(stream, text);
    };
    var con = {
      log: function () { out('stdout', formatArgs(arguments)); },
      warn: function () { out('stderr', formatArgs(arguments)); },
      dir: function (object, options) { out('stdout', inspect(object, options || {})); },
      time: function (label) {
        label = label === undefined ? 'default' : StringCtor(label);
        if (!timers.has(label)) timers.set(label, now());
      },
      timeEnd: function (label) {
        label = label === undefined ? 'default' : StringCtor(label);
        if (!timers.has(label)) return;
        out('stdout', label + ': ' + formatTime(now() - timers.get(label)));
        timers.delete(label);
      },
      timeLog: function (label) {
        label = label === undefined ? 'default' : StringCtor(label);
        if (!timers.has(label)) return;
        var data = $slice(arguments, 1);
        out('stdout', label + ': ' + formatTime(now() - timers.get(label)) + (data.length ? ' ' + formatArgs(data) : ''));
      },
      trace: function () {
        var text = formatArgs(arguments);
        out('stderr', 'Trace' + (text ? ': ' + text : ''));
      },
      assert: function (expression) {
        if (!expression) {
          var args = $slice(arguments, 1);
          if (args.length !== 0 && typeof args[0] === 'string') args[0] = 'Assertion failed: ' + args[0];
          else $unshift(args, 'Assertion failed');
          out('stderr', formatArgs(args));
        }
      },
      clear: function () {},
      count: function (label) {
        label = label === undefined ? 'default' : StringCtor(label);
        var n = (counts.get(label) || 0) + 1;
        counts.set(label, n);
        out('stdout', label + ': ' + n);
      },
      countReset: function (label) {
        label = label === undefined ? 'default' : StringCtor(label);
        counts.delete(label);
      },
      group: function () {
        if (arguments.length > 0) out('stdout', formatArgs(arguments));
        groupIndent += '  ';
      },
      groupEnd: function () { groupIndent = $slice(groupIndent, 0, groupIndent.length - 2); },
      table: function (tabularData, properties) {
        if (tabularData === null || typeof tabularData !== 'object') { out('stdout', formatArgs([tabularData])); return; }
        out('stdout', tableText(tabularData, properties));
      },
    };
    con.info = con.log;
    con.debug = con.log;
    con.dirxml = con.log;
    con.error = con.warn;
    con.groupCollapsed = con.group;
    return con;
  }

  return { inspect: inspect, formatArgs: formatArgs, makeConsole: makeConsole, hooks: hooks };
})();
var __inspect__ = __tutorFormat__.inspect;
var __formatArgs__ = __tutorFormat__.formatArgs;
var __makeConsole__ = __tutorFormat__.makeConsole;
`,On=String.raw`
var iterators = new SafeWeakMap(); // each iterator made since the wrappers are in place, and what it goes over
var trackIterators = function (replace) {
  var track = function (type, prototype, sizeOf, methods) {
    var iteratorPrototype = Object.getPrototypeOf(prototype.values.call(new global[type]()));
    var nativeNext = uncurryThis(iteratorPrototype.next);
    $forEach(Object.keys(methods), function (name) {
      var native = prototype[name];
      var make = uncurryThis(native);
      var wrapper = methods[name](function (collection) {
        var iterator = make(collection);
        iterators.set(iterator, {
          type: type, entries: name === 'entries', over: collection, sizeOf: sizeOf,
          make: make, next: nativeNext, standIn: null,
        });
        return iterator;
      });
      // One function has several names: a Map's entries is what for-of calls, a Set's values that and its keys.
      $forEach(['entries', 'keys', 'values', Symbol.iterator], function (key) {
        if (prototype[key] === native) replace(prototype, key, wrapper);
      });
    });
    replace(iteratorPrototype, 'next', { next() {
      var it = iterators.get(this);
      return nativeNext(it === undefined || it.standIn === null ? this : it.standIn);
    } }.next);
  };
  var size = function (prototype) { return uncurryThis(Object.getOwnPropertyDescriptor(prototype, 'size').get); };
  // (Methods written as methods: like the browser's own, they have no prototype and can't be called with new.)
  track('Map', Map.prototype, size(Map.prototype), {
    entries: function (make) { return { entries() { return make(this); } }.entries; },
    keys: function (make) { return { keys() { return make(this); } }.keys; },
    values: function (make) { return { values() { return make(this); } }.values; },
  });
  track('Set', Set.prototype, size(Set.prototype), {
    entries: function (make) { return { entries() { return make(this); } }.entries; },
    values: function (make) { return { values() { return make(this); } }.values; },
  });
};
// What an iterator has left: { type: 'Map' | 'Set', entries, items }, an entry
// being [key, value]; undefined for anything else.
var iteratorItems = function (iterator) {
  var it = iterators.get(iterator);
  if (it === undefined) return undefined;
  var items = [];
  var current = it.standIn === null ? iterator : it.standIn;
  for (var r = it.next(current); !r.done; r = it.next(current)) $push(items, r.value);
  // (With nothing left it is over for good, whatever is added later: so it is once Node has printed it.)
  if (items.length > 0) {
    it.standIn = it.make(it.over);
    for (var given = it.sizeOf(it.over) - items.length; given > 0; given--) it.next(it.standIn);
  }
  return { type: it.type, entries: it.entries, items: items };
};
`,fn=String.raw`
var __shareSnapshot__ = (function () {
${Xt}
  function sameValue(a, b) {
    if (a === b) return true;
    if (!a || !b || a.type !== b.type) return false;
    if (a.type === "ref") return a.heapId === b.heapId;
    return Object.is(a.value, b.value) && a.display === b.display;
  }
  function shareArray(previous, next, share) {
    if (previous === next) return next;
    var matchesPrevious = previous !== undefined && previous.length === next.length;
    var unchanged = true;
    var out = [];
    for (var i = 0; i < next.length; i++) {
      var old = previous ? previous[i] : undefined;
      var shared = share(old, next[i]);
      if (shared !== old) matchesPrevious = false;
      if (shared !== next[i]) unchanged = false;
      $push(out, shared);
    }
    return matchesPrevious ? previous : unchanged ? next : out;
  }
  function shareVariable(old, next) {
    return old && old.name === next.name && sameValue(old.value, next.value) ? old : next;
  }
  function shareFrame(old, next) {
    if (old === next) return old;
    if (!old || old.name !== next.name || old.isBlockScope !== next.isBlockScope || !sameValue(old.thisArg, next.thisArg)) return next;
    var variables = shareArray(old.variables, next.variables, shareVariable);
    var closureVars = next.closureVars && shareArray(old.closureVars, next.closureVars, shareVariable);
    if (variables === old.variables && closureVars === old.closureVars) return old;
    if (variables === next.variables && closureVars === next.closureVars) return next;
    var frame = Object.assign({}, next, { variables: variables });
    if (closureVars) frame.closureVars = closureVars;
    return frame;
  }
  function shareProperty(old, next) {
    return old && old.key === next.key && sameValue(old.value, next.value) && sameValue(old.keyValue, next.keyValue) ? old : next;
  }
  function shareConsoleLine(old, next) {
    return old && old.text === next.text && old.stream === next.stream ? old : next;
  }
  function shareHeapObject(old, next) {
    if (old === next) return old;
    if (!old || old.objectType !== next.objectType || old.label !== next.label || !sameValue(old.proto, next.proto)) return next;
    var properties = shareArray(old.properties, next.properties, shareProperty);
    return properties === old.properties ? old : properties === next.properties ? next : Object.assign({}, next, { properties: properties });
  }

  var previous;
  // The last version of each heap object, by id.
  var heap = new SafeMap();
  return function share(next) {
    var callStack = shareArray(previous && previous.callStack, next.callStack, shareFrame);
    var sharedHeap = shareArray(previous && previous.heap, next.heap, function (_old, obj) {
      var shared = shareHeapObject(heap.get(obj.id), obj);
      heap.set(obj.id, shared);
      return shared;
    });
    var stdout = next.stdout;
    if (previous && previous.stdout.length === next.stdout.length) {
      var same = true;
      for (var i = 0; i < next.stdout.length; i++) if (previous.stdout[i] !== next.stdout[i]) { same = false; break; }
      if (same) stdout = previous.stdout;
    }
    var consoleLines = next.console && shareArray(previous && previous.console, next.console, shareConsoleLine);
    var shared = next;
    if (callStack !== next.callStack || sharedHeap !== next.heap || stdout !== next.stdout || consoleLines !== next.console) {
      shared = Object.assign({}, next, { callStack: callStack, heap: sharedHeap, stdout: stdout });
      if (consoleLines) shared.console = consoleLines;
    }
    previous = shared;
    return shared;
  };
})();
`;function dn(e=""){return String.raw`(function () {
'use strict';
${Xt}

// ── Built-ins, as they were before the program ran (#87, #88) ──

var ObjectKeys = Object.keys, ObjectGetOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
var ObjectGetOwnPropertyNames = Object.getOwnPropertyNames, ObjectGetOwnPropertySymbols = Object.getOwnPropertySymbols;
var ObjectGetPrototypeOf = Object.getPrototypeOf, ObjectDefineProperty = Object.defineProperty, ObjectCreate = Object.create;
var ObjectAssign = Object.assign, ArrayIsArray = Array.isArray, ReflectConstruct = Reflect.construct, ReflectGet = Reflect.get;
var isEnumerable = uncurryThis(Object.prototype.propertyIsEnumerable);
var objectToString = uncurryThis(Object.prototype.toString);
var functionToString = uncurryThis(Function.prototype.toString);
var errorToString = uncurryThis(Error.prototype.toString);
var StringPrototypeLastIndexOf = uncurryThis(String.prototype.lastIndexOf);
var symbolToString = uncurryThis(Symbol.prototype.toString);
var bigintToString = typeof BigInt === 'function' ? uncurryThis(BigInt.prototype.toString) : null;
var getter = function (proto, key) { var d = ObjectGetOwnPropertyDescriptor(proto, key); return d && d.get ? uncurryThis(d.get) : null; };
var DateNow = Date.now, dateGetTime = uncurryThis(Date.prototype.getTime);
var dateToISOString = uncurryThis(Date.prototype.toISOString), dateToString = uncurryThis(Date.prototype.toString);
var mapSize = getter(Map.prototype, 'size'), setSize = getter(Set.prototype, 'size');
var mapEntries = uncurryThis(Map.prototype.entries), setValues = uncurryThis(Set.prototype.values);
var mapIteratorNext = uncurryThis(ObjectGetPrototypeOf(new Map().entries()).next);
var setIteratorNext = uncurryThis(ObjectGetPrototypeOf(new Set().values()).next);
var regexpSource = getter(RegExp.prototype, 'source');
var REGEXP_FLAGS = [['hasIndices', 'd'], ['global', 'g'], ['ignoreCase', 'i'], ['multiline', 'm'], ['dotAll', 's'], ['unicode', 'u'], ['unicodeSets', 'v'], ['sticky', 'y']];
for (var rf = 0; rf < REGEXP_FLAGS.length; rf++) REGEXP_FLAGS[rf][2] = getter(RegExp.prototype, REGEXP_FLAGS[rf][0]);
var TypedArrayPrototype = ObjectGetPrototypeOf(Uint8Array.prototype);
var typedArrayTag = getter(TypedArrayPrototype, Symbol.toStringTag), typedArrayLength = getter(TypedArrayPrototype, 'length');
var DatePrototype = Date.prototype, RegExpPrototype = RegExp.prototype, ErrorPrototype = Error.prototype;
var MapPrototype = Map.prototype, SetPrototype = Set.prototype;
var errorIsError = typeof Error.isError === 'function' ? Error.isError : null;
var HostPromise = Promise, hostThen = Promise.prototype.then, promiseThen = uncurryThis(hostThen);
var HostProxy = Proxy, HostDate = Date;
var HostMessageChannel = global.MessageChannel, hostSetTimeout = global.setTimeout, hostQueueMicrotask = global.queueMicrotask;
var hostStructuredClone = global.structuredClone, hostFetch = global.fetch, HostResponse = global.Response;
var hostAddEventListener = global.addEventListener;
var hostPerformance = global.performance;
var perfNow = hostPerformance && typeof hostPerformance.now === 'function' ? uncurryThis(hostPerformance.now) : null;

// A non-enumerable property, as the browser's own globals are.
var define = function (target, name, value) {
  ObjectDefineProperty(target, name, { value: value, writable: true, configurable: true, enumerable: false });
};

// The names the browser gives the program (more than the enumerable ones: a program may assign to any).
var hostNames = ObjectCreate(null);
(function () { for (var o = global; o !== null; o = ObjectGetPrototypeOf(o)) { var names = ObjectGetOwnPropertyNames(o); for (var i = 0; i < names.length; i++) hostNames[names[i]] = true; } })();

// ── State ──

var snapshots = [];
// The console, by line: stdout's lines, and every line with its stream (the
// snapshot's console once the program has written to stderr or opened a dialog).
var stdout = [];
var consoleLines = [];
var stderrUsed = false;
var dialogUsed = false;
var outputChars = 0;
var heapIds = new SafeWeakMap();      // object → heap id
var heapRegistry = ObjectCreate(null); // heap id → its latest drawing
var heapCounter = 0;
// Since the last step: was a frame pushed (a call), and how
// many loop iterations had begun. Either makes the next capture a step even
// on the line the frame last stepped at, as a call or a loop's backward jump
// is in CPython.
var framePushed = false;
// How many frames the last step showed, a loop's among them.
var lastDepth = 0;
var iterations = 0;
var stepIterations = 0;
// Loop iterations since the last step: a loop that takes no step (an empty
// body) is only stopped by this and the time budget (#91).
var sinceStep = 0;
var MAX_SNAPSHOTS = 5000;
var MAX_SILENT_ITERATIONS = 10000000;
var MAX_CONSOLE_LINES = 10000;
var MAX_CONSOLE_CHARS = 1000000;
// The time budget for the whole run, script and callbacks, before the worker's 10-second kill (#91).
var TIME_BUDGET_MS = 8500;
var runStart = DateNow();
// Why the run stopped early ('steps', 'time', 'loop', 'output'): once set, every
// step the program tries throws STOP again, so catching it doesn't let it run on.
var STOP = { tutorStop: true };
var stopReason = null;
// While a step is being recorded: the program's code, if the runtime ever ran
// some, takes no step and changes no frame (#88).
var busy = 0;
// After the script's synchronous code (#45): its timers and promise callbacks
// run before the reply. The step that starts a callback gets a label saying so.
var scriptDone = false;
var scriptEndStep = 0;
var nextLabel = null;
// Set by the program's close() (#92): no timer or callback runs after it.
var closed = false;

function stop(reason) {
  if (stopReason === null) stopReason = reason;
  throw STOP;
}
function timeUp() { return DateNow() - runStart > TIME_BUDGET_MS; }
// Before each step: the step cap, the time budget, and a run already stopped.
function going() {
  if (stopReason !== null) throw STOP;
  if (snapshots.length >= MAX_SNAPSHOTS) stop('steps');
  if (timeUp()) stop('time');
}

// Each step is recorded sharing what didn't change with the steps before it
// (sharer.ts, #49), so the reply's structured clone carries each unchanged
// frame, variable, heap object and console line once.
${fn}
function record(snap) {
  var shared = __shareSnapshot__(snap);
  $push(snapshots, shared);
  for (var i = 0; i < shownBlocks.length; i++) {
    var shown = shownBlocks[i];
    if (!shown || shared.callStack[i] === shown.block.entry) continue;
    var entry = shown.block.entry = shared.callStack[i];
    shown.block.variables = entry.variables;
    if (shown.outer && entry.closureVars) shown.outer.variables = entry.closureVars;
  }
  shownBlocks = [];
  sinceStep = 0;
}

// ── The reply ──

var LIMIT_MESSAGES = {
  steps: 'Stopped after ' + MAX_SNAPSHOTS + ' steps, the most that can be shown. Your code may contain an infinite loop.',
  loop: 'Infinite loop detected (a loop ran ' + MAX_SILENT_ITERATIONS + ' times without a step)',
  output: 'Stopped after ' + MAX_CONSOLE_LINES + ' lines of output, the most that can be shown.',
  outputChars: 'Stopped after ' + MAX_CONSOLE_CHARS + ' characters of output, the most that can be shown.',
};
var CLOSED_MESSAGE = 'The program called close(), which ends the worker: nothing after it runs.';

// The worker's reply once the program has run: its steps, and why it stopped
// early if it did. Called with the thrown value when the program threw.
function runResult(err, kind) {
  var thrown = arguments.length > 0;
  busy++;
  try {
    finishOutput();
    var msg = { type: 'result', snapshots: snapshots };
    if (stopReason !== null) {
      msg.error = { kind: 'limit', message: stopReason === 'time'
        ? 'Stopped after ' + (TIME_BUDGET_MS / 1000) + ' seconds, the longest a run can take.' + (scriptDone ? ' A timer may keep running forever (a setInterval never cleared).' : ' Your code may run too long to show step by step.')
        : LIMIT_MESSAGES[stopReason] };
    } else if (!thrown) {
      if (closed) msg.error = { kind: 'error', message: CLOSED_MESSAGE };
      else if (snapshots.length >= MAX_SNAPSHOTS) msg.error = { kind: 'limit', message: 'Stopped recording after ' + MAX_SNAPSHOTS + ' steps, the most that can be shown.' };
    } else {
      var text = uncaughtText(err);
      // A rejected promise nothing handled ends the run as Node ends it; the browser says "(in promise)".
      msg.error = { kind: 'exception', message: text.message + missingGlobal(text.message), stderr: (kind === 'promise' ? 'Uncaught (in promise) ' : 'Uncaught ') + text.trace };
    }
    return msg;
  } finally {
    busy--;
  }
}

// What a program written for a web page or for Node.js finds missing (#163):
// true in a worker, but it needn't be the program that is wrong.
function missingGlobal(message) {
  var m = $exec(/^ReferenceError: (?:Can't find variable: )?([$\w]+)(?: is not defined)?$/, message);
  if (m === null) return '';
  var where = $test(/^(?:document|window|localStorage|sessionStorage|HTMLElement|Image)$/, m[1]) ? 'without a web page'
    : $test(/^(?:require|module|exports|process|Buffer|__dirname|__filename)$/, m[1]) ? 'as a browser does, not in Node.js' : null;
  return where === null ? '' : '\nJSTutor runs your program ' + where + ', so there is no ' + m[1] + ' here.';
}

// An uncaught value's text (#94): an error as name: message, with its stack on
// the console (its frames name the program's lines, #47); anything else as the
// console prints it ({ code: 404 }), a primitive as String() writes it. Never
// throws, whatever was thrown.
function uncaughtText(err) {
  var message;
  try {
    if (err !== null && typeof err === 'object' && objectToString(err) === '[object Error]') {
      message = String(err.name) + ': ' + String(err.message);
      var trace = message;
      try { if (typeof err.stack === 'string' && $indexOf(err.stack, message) === 0) trace = err.stack; } catch (e) { /* a stack getter that throws */ }
      return { message: message, trace: trace };
    }
    if (typeof err === 'symbol') message = symbolToString(err);
    else if (err !== null && (typeof err === 'object' || typeof err === 'function')) message = __inspect__(err, { safe: true });
    else message = String(err);
  } catch (e) {
    try { message = objectToString(err); } catch (e2) { message = 'a value that can\'t be shown'; }
  }
  return { message: message, trace: message };
}

// Output written after the last step (a finally block's, on the way out of an
// uncaught exception) gets one more step, the last, at the same place.
function finishOutput() {
  var last = snapshots[snapshots.length - 1];
  if (!last || snapshots.length >= MAX_SNAPSHOTS) return;
  if (last.stdout.length === stdout.length && (last.console ? last.console.length : last.stdout.length) === consoleLines.length) return;
  var snap = { step: snapshots.length, line: last.line, callStack: last.callStack, heap: last.heap };
  outputOf(snap);
  record(snap);
}

// A snapshot's console: stdout's lines, and once the program has used stderr or a dialog, every line with its stream.
function outputOf(snap) {
  snap.stdout = $slice(stdout, 0);
  if (stderrUsed || dialogUsed) snap.console = $slice(consoleLines, 0);
  if (nextLabel) { snap.label = nextLabel; nextLabel = null; }
  return snap;
}

// ── The reply as posted (#56) ──
// A step's stdout holds all the output so far, and the reply's structured
// clone would copy each line once for every later step (a 2,500-line loop
// posted 230 MB). Posted, each step's stdout and console are what changed
// since the step before, [keep, ...added], as postedOutput.ts's postOutput
// writes them; the executor rebuilds the lists (receiveOutput).
var NO_LINES = [];
function outputChange(prev, next) {
  var n = prev.length < next.length ? prev.length : next.length;
  var keep = 0;
  if (prev === next) keep = n;
  else while (keep < n && prev[keep] === next[keep]) keep++;
  var change = [keep];
  for (var i = keep; i < next.length; i++) $push(change, next[i]);
  return change;
}
function postable(msg) {
  if (msg.type !== 'result' || msg.snapshots.length === 0) return msg;
  var stdoutChanges = [], consoleChanges = [], anyConsole = false, posted = [];
  var prevStdout = [], prevConsole = [];
  for (var i = 0; i < msg.snapshots.length; i++) {
    var snap = msg.snapshots[i];
    $push(stdoutChanges, outputChange(prevStdout, snap.stdout));
    prevStdout = snap.stdout;
    if (snap.console) {
      anyConsole = true;
      $push(consoleChanges, outputChange(prevConsole, snap.console));
      prevConsole = snap.console;
    } else {
      $push(consoleChanges, null);
      prevConsole = [];
    }
    // no prototype: nothing the program put on Object.prototype runs
    var copy = ObjectCreate(null);
    var keys = ObjectKeys(snap);
    for (var k = 0; k < keys.length; k++) if (keys[k] !== 'console') copy[keys[k]] = snap[keys[k]];
    copy.stdout = NO_LINES;
    $push(posted, copy);
  }
  var output = ObjectCreate(null);
  output.stdout = stdoutChanges;
  if (anyConsole) output.console = consoleChanges;
  var reply = ObjectCreate(null);
  reply.type = 'result';
  reply.snapshots = posted;
  reply.output = output;
  if (msg.error) reply.error = msg.error;
  return reply;
}

// ── The frames and their variables ──
//
// The program never hands its variables over: each scope of its code has a
// reader (instrumenter.ts), and a step reads those that can have changed.
// A reader: { names, fill }, fill putting each variable's value at its name's
// place in a list, or nothing for one in its temporal dead zone.
//
// A frame: { name, reader, scope, closure, rawThis, … }. reader is of the
// variables of the function's own scope, closure of those it closes over;
// scope is the innermost block the
// function's code is in, { parent, label, reader, blocks }, or null outside all
// of its blocks. A block's variables are shown with the function's, or in a
// frame of their own where the block has a label (a loop, or a block with a
// variable that hides another, #171).
var NO_VARIABLES = { names: [], fill: function () {} };
var callStack = [{ name: 'Global', reader: NO_VARIABLES, scope: null }];
var nameLists = new SafeMap(); // 'a b' → ['a', 'b']
function makeReader(names, fill) {
  if (!names) return NO_VARIABLES;
  if (!nameLists.has(names)) nameLists.set(names, $split(names, ' '));
  return { names: nameLists.get(names), fill: fill };
}
function readVariables(reader) {
  var values = [];
  for (var i = 0; i < reader.names.length; i++) $push(values, ABSENT);
  reader.fill(values);
  return { names: reader.names, values: values };
}
// More variables beside those: one of the same name takes its place.
function addVariables(vars, more) {
  var names = $slice(vars.names, 0), values = vars.values;
  for (var i = 0; i < more.names.length; i++) {
    var at = $indexOf(names, more.names[i]);
    if (at === -1) { $push(names, more.names[i]); $push(values, more.values[i]); }
    else if (more.values[i] !== ABSENT) values[at] = more.values[i];
  }
  return { names: names, values: values };
}

// A block's scope. uncounted: a frame that isn't one the steps go by (depth).
function scope(parent, label, names, fill, uncounted) {
  return { parent: parent, label: label, reader: makeReader(names, fill), blocks: (parent ? parent.blocks : 0) + (label !== null && !uncounted ? 1 : 0) };
}
// Where the running code is, for code that runs before the next step says so (a loop's test, its update).
function at(scope) {
  if (!busy) callStack[callStack.length - 1].scope = scope || null;
}
// A function's reader, once its body begins. changes: another function assigns a variable its frame shows (#146).
function reads(frame, names, fill, changes) {
  if (frame === DETACHED) return;
  frame.reader = makeReader(names, fill);
  frame.changes = !!changes;
}

// The frames a step shows, a loop's included.
function depth() {
  var n = callStack.length;
  for (var i = 0; i < callStack.length; i++) if (callStack[i].scope !== null) n += callStack[i].scope.blocks;
  return n;
}

// Read a frame's variables: its blocks, the function's own first, then each
// that is shown in a frame of its own; and outer, those it closes over.
function readFrame(frame, ctx) {
  var scopes = [];
  for (var s = frame.scope; s !== null; s = s.parent) $push(scopes, s);
  var own = readVariables(frame.reader);
  if (frame === callStack[0]) own = addVariables(own, undeclaredGlobals(own.names));
  var blocks = [{ name: frame.name, vars: own }];
  for (var i = scopes.length - 1; i >= 0; i--) {
    var vars = readVariables(scopes[i].reader);
    var last = blocks[blocks.length - 1];
    if (scopes[i].label !== null) $push(blocks, { name: scopes[i].label, vars: vars });
    else last.vars = addVariables(last.vars, vars);
  }
  for (var b = 0; b < blocks.length; b++) blocks[b] = drawBlock(blocks[b], frame.blocks && frame.blocks[b], ctx);
  frame.blocks = blocks;
  if (frame.closure) {
    // (The waiting frames of a recursive closure have the same one: one drawing for them all.)
    var closed = { name: '', vars: readVariables(frame.closure) };
    if (!ctx.outer || !sameVariables(closed, ctx.outer)) ctx.outer = drawBlock(closed, frame.outer, ctx);
    frame.outer = ctx.outer;
  }
  frame.stale = false;
}
function sameVariables(block, last) {
  var a = block.vars, b = last.vars;
  if (block.name !== last.name || a.names.length !== b.names.length) return false;
  for (var i = 0; i < a.names.length; i++) if (a.names[i] !== b.names[i] || !Object.is(a.values[i], b.values[i])) return false;
  return true;
}
// A block with its variables drawn: the last drawing of it, if they have the
// values they had, so that a thousand waiting frames cost little (the objects
// among them are drawn again).
function drawBlock(block, last, ctx) {
  if (!last || !sameVariables(block, last)) { block.variables = serializeVars(block.vars, ctx); return block; }
  var values = block.vars.values;
  for (var i = 0; i < values.length; i++) {
    if (values[i] !== null && values[i] !== ABSENT && (typeof values[i] === 'object' || typeof values[i] === 'function')) serializeValue(values[i], ctx);
  }
  return last;
}

// The call stack as a step shows it. Read now: the Global frame (a callback
// changes a global, #45); the function that is running; and one waiting on a
// call, if a variable of it can change meanwhile (#146), or if this is the
// first step since it made the call, whose statement may have set some. Any
// other has the variables it had, and the objects they refer to are as
// whatever changed them drew them. returned: what the running function
// returns, if it does.
function readStack(ctx, returned) {
  var out = [];
  shownBlocks = [];
  var top = callStack.length - 1;
  for (var i = 0; i <= top; i++) {
    var frame = callStack[i];
    if (i === 0 || i === top || frame.changes || frame.stale || !frame.blocks) readFrame(frame, ctx);
    // Its this, from the live reference, so mutations are visible.
    var thisArg = frame.rawThis === undefined ? undefined : serializeValue(frame.rawThis, ctx);
    var closureVars = frame.outer && frame.outer.variables.length > 0 ? frame.outer.variables : undefined;
    for (var b = 0; b < frame.blocks.length; b++) {
      var block = frame.blocks[b];
      var entry = block.entry;
      if (!entry || b === 0 && (entry.closureVars !== closureVars || (entry.thisArg && entry.thisArg.heapId) !== (thisArg && thisArg.heapId))) {
        entry = block.entry = { name: block.name, variables: block.variables };
        if (b > 0) entry.isBlockScope = true;
        else {
          if (closureVars) entry.closureVars = closureVars;
          if (thisArg) entry.thisArg = thisArg;
        }
      }
      if (b === 0 && i === top && returned) {
        entry = ObjectAssign({}, entry, { variables: $slice(entry.variables, 0) });
        $push(entry.variables, { name: 'return ↵', value: returned.value });
        block = null;
      }
      $push(shownBlocks, block && { block: block, outer: b === 0 ? frame.outer : null });
      $push(out, entry);
    }
  }
  return out;
}
// What the call stack's entries were made from: each keeps the version its
// step was recorded with, shared with the steps before it (record).
var shownBlocks = [];

// A frame pushed for a parameter's default value, whose evaluation threw: its function never began (#169).
function dropEntered() {
  while (callStack[callStack.length - 1].entering) callStack.length--;
}

// ── Drawing values (#48, #88, #93) ──

// A drawing's bookkeeping: the heap objects drawn so far, once each.
function newDrawing() { return { heap: [], visited: new SafeSet() }; }

function heapIdOf(obj) {
  var id = heapIds.get(obj);
  if (id === undefined) { id = String(++heapCounter); heapIds.set(obj, id); }
  return id;
}

function serializeValue(val, ctx) {
  if (val === null) return { type: 'null', value: null };
  if (val === undefined) return { type: 'undefined', value: null };
  var t = typeof val;
  // NaN, the infinities and -0 say what they are (#48): JSON has no such numbers, and -0 prints as 0.
  if (t === 'number') {
    if (val !== val) return { type: t, value: val, display: 'NaN' };
    if (val === Infinity || val === -Infinity) return { type: t, value: val, display: val > 0 ? 'Infinity' : '-Infinity' };
    if (val === 0 && 1 / val < 0) return { type: t, value: val, display: '-0' };
    return { type: t, value: val };
  }
  if (t === 'boolean') return { type: t, value: val };
  if (t === 'string') return { type: 'string', value: val };
  if (t === 'symbol') return { type: 'symbol', value: symbolToString(val) };
  // A BigInt says it is one: 10n, not 10 (#93).
  if (t === 'bigint') { var digits = bigintToString(val); return { type: 'bigint', value: digits, display: digits + 'n' }; }
  if (t === 'object' || t === 'function') {
    // A proxy is drawn as its target, running none of its traps, as Node's console shows it (#88).
    var obj = val;
    while (proxyTargets.has(obj) && proxyTargets.get(obj) !== null) obj = proxyTargets.get(obj);
    var heapId = heapIdOf(obj);
    if (!ctx.visited.has(obj)) {
      ctx.visited.add(obj);
      $push(ctx.heap, serializeHeapObject(obj, heapId, ctx));
    }
    return { type: 'ref', heapId: heapId };
  }
  return { type: 'undefined', value: null };
}

// Never throws: an object that can't be read is still drawn, so no reference to it dangles (#88).
function serializeHeapObject(obj, heapId, ctx) {
  var heapObj;
  try {
    heapObj = drawObject(obj, heapId, ctx);
  } catch (e) {
    heapObj = { id: heapId, objectType: 'object', label: '[unreadable]', properties: [] };
  }
  heapRegistry[heapId] = heapObj;
  return heapObj;
}

function drawObject(obj, heapId, ctx) {
  var properties = [];
  var card = function (objectType, label) { return { id: heapId, objectType: objectType, label: label, properties: properties }; };
  // The global object is a card of its own, not the browser's thousands of names (#87).
  if (obj === global) return card('object', 'globalThis');
  if (proxyTargets.has(obj)) return card('object', 'Revoked Proxy');
  // A class that extends Array, Map or Set gives the card its name.
  var subclass = function (base) { var name = constructorName(obj); return name && name !== base ? name : ''; };
  if (ArrayIsArray(obj)) {
    drawElements(obj, obj.length, properties, ctx);
    drawNamedProperties(obj, properties, ctx);
    return card('array', subclass('Array'));
  }
  if (typeof obj === 'function') {
    // A class's static members, and a function's own properties (fib.cache), are drawn on its card (#93).
    drawOwnProperties(obj, properties, ctx);
    drawPrivateFields(obj, obj, properties, ctx);
    return card(isClass(obj) ? 'classDefinition' : 'function', functionName(obj) || 'anonymous');
  }
  var kind = builtinKind(obj);
  // A typed array is drawn as an array, its first 100 elements: not every index at every step (#91).
  if (kind === 'typedArray') {
    drawElements(obj, typedArrayLength(obj), properties, ctx);
    return card('array', typedArrayTag(obj));
  }
  if (kind === 'date') {
    var time = dateGetTime(obj);
    return card('date', time !== time ? 'Invalid Date' : dateToISOString(obj));
  }
  if (kind === 'regexp') {
    var flags = '';
    for (var f = 0; f < REGEXP_FLAGS.length; f++) if (REGEXP_FLAGS[f][2] !== null && REGEXP_FLAGS[f][2](obj)) flags += REGEXP_FLAGS[f][1];
    return card('regexp', '/' + regexpSource(obj) + '/' + flags);
  }
  if (kind === 'error') {
    // Its stack isn't read: V8 writes a stack's text the first time it is read,
    // from the error's name then, which a step taken before a constructor sets
    // the name would freeze (#47). Its message, unless a getter (#88).
    var message = dataProperty(obj, 'message');
    $push(properties, { key: 'message', value: message.found ? serializeValue(message.value, ctx) : { type: 'string', value: message.accessor ? '<getter>' : '' } });
    drawOwnProperties(obj, properties, ctx, ['message', 'stack']);
    return card('error', constructorName(obj) || 'Error');
  }
  if (kind === 'map') {
    // The first 50 entries (and how many more), read from the map itself, not its forEach (#88, #93).
    // Each entry's key text tells it apart (#57): a string quoted as Node writes it, so 1, '1' and 1n are three keys.
    var mapKeyText = function (k, keyValue) {
      if (keyValue.type === 'ref') return '#' + keyValue.heapId;
      if (typeof k === 'symbol') return symbolToString(k);
      if (typeof k === 'string') return "'" + k + "'";
      if (typeof k === 'bigint') return String(k) + 'n';
      return String(k);
    };
    var mapIterator = mapEntries(obj);
    for (var m = 0; m < 50; m++) {
      var entry = mapIteratorNext(mapIterator);
      if (entry.done) break;
      var k = entry.value[0];
      // The key is drawn as a value too, so an object key is a reference to its object (#48).
      var keyValue = serializeValue(k, ctx);
      $push(properties, {
        key: mapKeyText(k, keyValue),
        keyValue: keyValue,
        value: serializeValue(entry.value[1], ctx),
      });
    }
    moreMarker(mapSize(obj) - 50, properties);
    drawNamedProperties(obj, properties, ctx);
    return card('map', subclass('Map'));
  }
  if (kind === 'set') {
    var setIterator = setValues(obj);
    for (var s = 0; s < 50; s++) {
      var item = setIteratorNext(setIterator);
      if (item.done) break;
      $push(properties, { key: String(s), value: serializeValue(item.value, ctx) });
    }
    moreMarker(setSize(obj) - 50, properties);
    drawNamedProperties(obj, properties, ctx);
    return card('set', subclass('Set'));
  }
  // An object: its class if it has one, its own enumerable properties, and its private fields (#93).
  var name = constructorName(obj);
  drawOwnProperties(obj, properties, ctx);
  drawPrivateFields(obj, obj, properties, ctx);
  return name && name !== 'Object' ? card('class', name) : card('object', '');
}

// What kind of built-in an object is, by the prototypes it inherits from,
// confirmed by the built-in's own check (a Date made in a subclass is a date;
// an object inheriting from Date.prototype isn't).
function builtinKind(obj) {
  for (var p = ObjectGetPrototypeOf(obj); p !== null; p = ObjectGetPrototypeOf(p)) {
    if (p === TypedArrayPrototype) return typedArrayTag(obj) !== undefined ? 'typedArray' : null;
    if (p === DatePrototype) return brand(dateGetTime, obj) ? 'date' : null;
    if (p === RegExpPrototype) return brand(regexpSource, obj) ? 'regexp' : null;
    if (p === MapPrototype) return brand(mapSize, obj) ? 'map' : null;
    if (p === SetPrototype) return brand(setSize, obj) ? 'set' : null;
    if (p === ErrorPrototype) return errorIsError === null || errorIsError(obj) ? 'error' : null;
  }
  return null;
}
function brand(check, v) { try { check(v); return true; } catch (e) { return false; } }

// An array's or typed array's first 100 elements, read by their descriptors:
// a hole is drawn as empty, a getter isn't called (#48).
function drawElements(obj, length, properties, ctx) {
  for (var i = 0; i < length && i < 100; i++) {
    var cell = ObjectGetOwnPropertyDescriptor(obj, i);
    var value = !cell ? { type: 'empty', value: null, display: 'empty' }
      : !('value' in cell) ? { type: 'string', value: accessorText(cell) }
      : serializeValue(cell.value, ctx);
    $push(properties, { key: String(i), value: value });
  }
  moreMarker(length - 100, properties);
}

// "(N more)" after the entries drawn: arrays after 100, objects, maps and sets after 50 (#93).
function moreMarker(more, properties) {
  if (more > 0) $push(properties, { key: '...', value: { type: 'string', value: '(' + more + ' more)' } });
}

// The properties an array, map or set has besides its elements (#160): a
// match's index, input and groups, scores.max, the fields of a class that
// extends one. Their keys start with a dot, which the page shows under the
// elements. (Not of an array so long that listing its keys at every step would show.)
function drawNamedProperties(obj, properties, ctx) {
  if (ArrayIsArray(obj) && obj.length > 1000) return;
  var named = [];
  drawOwnProperties(obj, named, ctx);
  drawPrivateFields(obj, obj, named, ctx);
  for (var i = 0; i < named.length; i++) $push(properties, { key: '.' + named[i].key, value: named[i].value });
}

function accessorText(desc) { return desc.get && desc.set ? '<accessor>' : desc.get ? '<getter>' : '<setter>'; }

// An object's own enumerable properties, Symbol keys included as [Symbol(id)]
// (#48), the first 50, by their descriptors: a getter is drawn, never called.
// An array's indices, first among its keys, are its elements, drawn as such.
function drawOwnProperties(obj, properties, ctx, skip) {
  var keys = ObjectKeys(obj);
  var symbols = ObjectGetOwnPropertySymbols(obj);
  for (var sk = 0; sk < symbols.length; sk++) if (isEnumerable(obj, symbols[sk])) $push(keys, symbols[sk]);
  var shown = 0;
  var more = 0;
  var k = 0;
  if (ArrayIsArray(obj)) while (k < keys.length && String(keys[k] >>> 0) === keys[k]) k++;
  for (; k < keys.length; k++) {
    var key = keys[k];
    if (skip && $indexOf(skip, key) !== -1) continue;
    if (shown === 50) { more++; continue; }
    var desc = ObjectGetOwnPropertyDescriptor(obj, key);
    if (!desc) continue;
    var keyText = typeof key === 'symbol' ? '[' + symbolToString(key) + ']' : key;
    $push(properties, { key: keyText, value: 'value' in desc ? serializeValue(desc.value, ctx) : { type: 'string', value: accessorText(desc) } });
    shown++;
  }
  moreMarker(more, properties);
}

// A data property's value, up the prototype chain, never calling a getter.
function dataProperty(obj, key) {
  for (var p = obj; p !== null && p !== undefined; p = ObjectGetPrototypeOf(p)) {
    var d = ObjectGetOwnPropertyDescriptor(p, key);
    if (!d) continue;
    return 'value' in d ? { found: true, value: d.value } : { found: false, accessor: true };
  }
  return { found: false, accessor: false };
}

// A class, by its text: a class to the student, though typeof says function (#161).
var classes = new SafeWeakMap();
function isClass(fn) {
  if (!classes.has(fn)) classes.set(fn, $slice(functionToString(fn), 0, 5) === 'class');
  return classes.get(fn);
}

// A function's name, unless a static getter computes it.
function functionName(fn) {
  var d = ObjectGetOwnPropertyDescriptor(fn, 'name');
  return d && typeof d.value === 'string' ? d.value : '';
}

// The name of the class an object was made by, as obj.constructor.name reads
// it: the first constructor up its prototype chain (an anonymous class has
// none). A built-in getter (Iterator.prototype's) runs no program code, so it
// is followed; a program's getter isn't called.
function constructorName(obj) {
  for (var p = ObjectGetPrototypeOf(obj); p !== null; p = ObjectGetPrototypeOf(p)) {
    var d = ObjectGetOwnPropertyDescriptor(p, 'constructor');
    if (!d) continue;
    var ctor = 'value' in d ? d.value : isNative(d.get) ? ReflectApply(d.get, obj, []) : undefined;
    return typeof ctor === 'function' ? functionName(ctor) || null : null;
  }
  return null;
}
function isNative(fn) {
  if (typeof fn !== 'function' || looksNative.has(fn)) return false;
  try { return $test(/\{\s*\[native code\]\s*\}$/, functionToString(fn)); } catch (e) { return false; }
}

// Private fields (#93): each class with some gives the runtime a reader for
// each (__privateNames__, from a static block the instrumenter adds). An
// object shows those of every class it was made by; a class its static ones.
var privateReaders = new SafeWeakMap();
var ABSENT = { absent: true };
function drawPrivateFields(obj, target, properties, ctx) {
  var classes = [];
  if (typeof obj === 'function') $push(classes, obj);
  else {
    for (var p = ObjectGetPrototypeOf(obj); p !== null; p = ObjectGetPrototypeOf(p)) {
      var d = ObjectGetOwnPropertyDescriptor(p, 'constructor');
      if (d && typeof d.value === 'function' && privateReaders.has(d.value)) $unshift(classes, d.value);
    }
  }
  for (var c = 0; c < classes.length; c++) {
    var readers = privateReaders.get(classes[c]);
    if (!readers) continue;
    var names = ObjectKeys(readers);
    for (var n = 0; n < names.length; n++) {
      var value;
      try { value = readers[names[n]](target, ABSENT); } catch (e) { value = ABSENT; }
      if (value !== ABSENT) $push(properties, { key: names[n], value: serializeValue(value, ctx) });
    }
  }
}
function privateNames(cls, readers) {
  if (typeof cls === 'function') privateReaders.set(cls, readers);
}

// ── Heap collection ──

// Walk all frames in a stack snapshot and collect every referenced
// HeapObject (transitively through object properties) from the registry.
function collectHeap(stackSnapshot) {
  var seen = ObjectCreate(null);
  var result = [];
  function visit(val) {
    if (!val || val.type !== 'ref') return;
    if (seen[val.heapId]) return;
    seen[val.heapId] = true;
    var obj = heapRegistry[val.heapId];
    if (obj) {
      $push(result, obj);
      for (var p = 0; p < obj.properties.length; p++) {
        visit(obj.properties[p].value);
        if (obj.properties[p].keyValue) visit(obj.properties[p].keyValue);
      }
    }
  }
  for (var f = 0; f < stackSnapshot.length; f++) {
    var vars = stackSnapshot[f].variables;
    for (var v = 0; vars && v < vars.length; v++) visit(vars[v].value);
    var cvars = stackSnapshot[f].closureVars;
    for (var cv = 0; cvars && cv < cvars.length; cv++) visit(cvars[cv].value);
    if (stackSnapshot[f].thisArg) visit(stackSnapshot[f].thisArg);
  }
  return result;
}

// ── Steps ──

// Each variable of a { name: value } object, serialized.
function serializeVars(vars, ctx) {
  var entries = [];
  for (var i = 0; i < vars.names.length; i++) {
    if (vars.values[i] !== ABSENT) $push(entries, { name: vars.names[i], value: serializeValue(vars.values[i], ctx) });
  }
  return entries;
}

// A test's step (#24), with its result. loop, names, values: the loop's own
// variables, in a frame of theirs: a for loop's let and const, whose scope is
// made in the loop's body.
function condition(value, line, expression, scope, loop, names, values) {
  if (busy) return value;
  going();
  var columnRange = null;
  if (ArrayIsArray(line)) {
    columnRange = { startCol: line[1], endCol: line[2] };
    line = line[0];
  }
  busy++;
  try {
    dropEntered();
    callStack[callStack.length - 1].scope = scope || null;
    var ctx = newDrawing();
    var stack = readStack(ctx);
    if (loop) $push(stack, { name: loop, variables: names ? serializeVars({ names: makeReader(names).names, values: values }, ctx) : [], isBlockScope: true });
    var snap = outputOf({ step: snapshots.length, line: line, callStack: stack, heap: collectHeap(stack), condition: { expression: expression, result: !!value, line: line } });
    if (columnRange) snap.columnRange = columnRange;
    lastDepth = depth() + (loop ? 1 : 0);
    record(snap);
  } finally {
    busy--;
  }
  return value;
}

// The step before a statement runs (#24), in the block its scope says. As
// CPython reports a line once while a frame stays on it, a statement on the
// line its frame last stepped at (a(); b();, if (n < 2) return n;) takes no
// step of its own. The final capture is always a step.
function capture(line, scope) {
  if (busy) return;
  going();
  takeStep(line, scope || null, false);
}

function takeStep(line, scope, isFinal) {
  var columnRange = null;
  if (ArrayIsArray(line)) {
    columnRange = { startCol: line[1], endCol: line[2] };
    line = line[0];
  }
  busy++;
  try {
    dropEntered();
    callStack[callStack.length - 1].scope = scope;
    var last = snapshots[snapshots.length - 1];
    var now = depth();
    var sameDepth = last && lastDepth === now;
    if (isFinal) {
      // The final state marks the line that ran last, if the program's frame took that step.
      if (sameDepth) line = last.line;
    } else if (sameDepth && last.line === line && (last.condition || (!framePushed && iterations === stepIterations))) {
      // (A statement on its test's line, as in while (a < 3) a++;, is part of the test's step.)
      return;
    }
    framePushed = false;
    stepIterations = iterations;
    var ctx = newDrawing();
    var stack = readStack(ctx);
    var snap = outputOf({ step: snapshots.length, line: line, callStack: stack, heap: collectHeap(stack) });
    if (columnRange) snap.columnRange = columnRange;
    lastDepth = now;
    record(snap);
  } finally {
    busy--;
  }
}

// ── Frames ──

// A frame the program's code would push while a step is being recorded: never on the stack.
var DETACHED = { name: '', reader: NO_VARIABLES, scope: null };

function pushOnto(frame) {
  // A function entered on an empty stack after the script ended was called by the event loop.
  if (scriptDone && callStack.length === 1 && !nextLabel) nextLabel = 'promise callback';
  callStack[callStack.length - 1].stale = true;
  $push(callStack, frame);
}

// names, fill: a reader of the variables the function closes over (#90), made
// inside it by the instrumenter. thisVal: its this, unless it is an arrow function.
// id: its frame may be there already, pushed for its parameters' defaults (#169).
function pushFrame(name, names, fill, thisVal, id) {
  if (busy) return DETACHED;
  var top = callStack[callStack.length - 1];
  var frame = id && top.entering === id && top.entered ? top : null;
  if (frame) { frame.entering = 0; frame.stale = true; }
  else { frame = { name: name, reader: NO_VARIABLES, scope: null }; pushOnto(frame); }
  if (names) frame.closure = makeReader(names, fill);
  // Its this, unless it is the global object or there is none.
  if (thisVal !== undefined && thisVal !== global) frame.rawThis = thisVal;
  framePushed = true;
  return frame;
}

// A function's frame, pushed while its parameters' default values are worked
// out, if one calls a function (#169): __enter__ before the value,
// __entered__ once it is there. The body takes the frame over (pushFrame).
function enter(name, id, names, fill, thisVal) {
  if (busy) return;
  var top = callStack[callStack.length - 1];
  if (top.entering === id && top.entered) { top.entered = false; top.reader = makeReader(names, fill); return; }
  var frame = { name: name, reader: makeReader(names, fill), scope: null, entering: id, entered: false };
  if (thisVal !== undefined && thisVal !== global) frame.rawThis = thisVal;
  pushOnto(frame);
  framePushed = true;
}
function entered(value) {
  var top = callStack[callStack.length - 1];
  if (!busy && top.entering) top.entered = true;
  return value;
}

// A derived class's constructor has its this once super() returns (#93): super(…)'s value.
function thisReady(frame, value) {
  if (frame && frame !== DETACHED) frame.rawThis = value;
  return value;
}

// Take a frame, and every frame above it, off the stack, wherever it is now
// (#44). Each function's body ends in a finally calling this, so the frame
// goes when its code has ended, however it does: a return, once the finally
// blocks around it have run (#168), a throw.
// A suspended generator or async function that ends (a rejected await nothing
// caught, a generator's return()) drops its saved frames.
function leave(frame) {
  if (!frame || frame === DETACHED) return;
  if (frame.saved) { frame.saved = null; return; }
  var at = $lastIndexOf(callStack, frame);
  if (at > 0) callStack.length = at;
}

// At a yield or await, a generator's or async function's frame leaves the
// stack, as a debugger shows it, and comes back when it resumes, on top of
// whatever is running then (#44).
function suspend(frame, value) {
  if (busy || frame === DETACHED) return value;
  var at = $lastIndexOf(callStack, frame);
  if (at > 0) frame.saved = $splice(callStack, at);
  return value;
}
function resume(frame, value) {
  if (busy || frame === DETACHED) return value;
  var saved = frame.saved;
  if (saved) {
    if (scriptDone && callStack.length === 1 && !nextLabel) nextLabel = 'resumed after await';
    frame.saved = null;
    callStack[callStack.length - 1].stale = true;
    for (var i = 0; i < saved.length; i++) $push(callStack, saved[i]);
    framePushed = true;
  }
  return value;
}

// yield* xs and for await (x of xs) wait without a yield or await the
// instrumenter could wrap: the frame leaves the stack at each value they wait
// for, through an iterator that stands for the program's own. It gives the
// very results that one gives, so nothing takes another turn of the event
// loop, and it is made, and asked, where JavaScript does.
function standIn(value, symbol, method, before, after) {
  var make = function () {
    var inner = ReflectApply(method, value, []);
    if (inner === null || typeof inner !== 'object' && typeof inner !== 'function') return inner;
    var next = inner.next;
    var pass = function (fn) {
      return function (sent) {
        before();
        try { return ReflectApply(fn, inner, arguments.length ? [sent] : []); } finally { after(); }
      };
    };
    var outer = { next: typeof next === 'function' ? pass(next) : next };
    var optional = function (name) {
      ObjectDefineProperty(outer, name, { get: function () { var fn = inner[name]; return typeof fn === 'function' ? pass(fn) : fn; } });
    };
    optional('return');
    optional('throw');
    return outer;
  };
  var iterable = { __proto__: null };
  iterable[symbol] = make;
  return iterable;
}

// for await (x of xs): the values of xs, the function suspended while it waits for each (#172).
// text: xs as the program writes it, for the browser's own message if it can't be iterated.
function awaiting(frame, value, text) {
  if (busy || frame === DETACHED || value === null || value === undefined) return value;
  var symbol = Symbol.asyncIterator;
  var method = value[symbol];
  if (method === undefined || method === null) { symbol = Symbol.iterator; method = value[symbol]; }
  if (method === undefined || method === null) throw new TypeError(text + ' is not async iterable');
  if (typeof method !== 'function') return value;
  return standIn(value, symbol, method, function () {}, function () { suspend(frame); });
}

// yield* xs: the function is on the stack while xs works out its next value, which it is asked for
// through it, and waits with it (#169).
function delegate(frame, value, isAsync) {
  if (busy || frame === DETACHED || value === null || value === undefined) return suspend(frame, value);
  var symbol = isAsync ? Symbol.asyncIterator : Symbol.iterator;
  var method = value[symbol];
  if (isAsync && (method === undefined || method === null)) { symbol = Symbol.iterator; method = value[symbol]; }
  if (typeof method !== 'function') return suspend(frame, value);
  return standIn(value, symbol, method, function () { resume(frame); }, function () { suspend(frame); });
}

// A return: a step showing the returned value. The frame leaves once the
// function's code has ended (__leave__): a finally block around the return
// runs first (#168). atEnd: at the function's closing brace, outside its blocks.
function popFrame(retVal, line, atEnd) {
  if (busy) return retVal;
  if (stopReason === null && timeUp()) stop('time');
  if (line === undefined || callStack.length === 1 || stopReason !== null || snapshots.length >= MAX_SNAPSHOTS) return retVal;
  busy++;
  try {
    dropEntered();
    if (atEnd) callStack[callStack.length - 1].scope = null;
    var ctx = newDrawing();
    var stack = readStack(ctx, { value: serializeValue(retVal, ctx) });
    lastDepth = depth();
    record(outputOf({ step: snapshots.length, line: line, callStack: stack, heap: collectHeap(stack) }));
  } finally {
    busy--;
  }
  return retVal;
}

// Each loop iteration (the loop guard, #91): a loop that takes no step stops
// after MAX_SILENT_ITERATIONS, and every loop at the time budget.
function loop() {
  if (busy) return;
  if (stopReason !== null) throw STOP;
  iterations++;
  if (++sinceStep > MAX_SILENT_ITERATIONS) stop('loop');
  if ((iterations & 1023) === 0 && timeUp()) stop('time');
}

// ── The end of the script, and its callbacks (#45) ──

// names, fill: a reader of the top-level names the program declares.
// assigned: the names it assigns without declaring them, which JavaScript
// makes properties of the global object (#147), as it does this.x = 1 there:
// they are shown after the declared ones, in the order they appeared. One the
// browser has as well (name, in a worker) counts once the program has given
// it another value.
var borrowed = ObjectCreate(null);
function setGlobals(names, fill, assigned) {
  callStack[0].reader = makeReader(names, fill);
  for (var i = 0; assigned && i < assigned.length; i++) if (hostNames[assigned[i]]) borrowed[assigned[i]] = global[assigned[i]];
}
function undeclaredGlobals(declared) {
  var vars = { names: [], values: [] };
  var add = function (name, value) { $push(vars.names, name); $push(vars.values, value); };
  var shared = ObjectKeys(borrowed);
  for (var s = 0; s < shared.length; s++) if (global[shared[s]] !== borrowed[shared[s]]) add(shared[s], global[shared[s]]);
  var keys = ObjectKeys(global);
  for (var k = 0; k < keys.length; k++) {
    if (hostNames[keys[k]] || $indexOf(declared, keys[k]) !== -1) continue;
    var desc = ObjectGetOwnPropertyDescriptor(global, keys[k]);
    if (desc && 'value' in desc) add(keys[k], desc.value);
  }
  return vars;
}

// The script's last step: the state when its synchronous code has run (all
// of it, if nothing is left to run). The program's timers and promise
// callbacks run after it, each step that starts one labeled.
function endScript(line) {
  if (line > 0) {
    going();
    takeStep(line, null, true);
  }
  scriptDone = true;
  scriptEndStep = snapshots.length;
}

// Timers run by virtual time, so a 2-second timeout takes no time: in order
// of when they are due, then of when they were set, a delay below 1 ms being 1
// ms (as in Node). Each callback runs after the microtasks before it.
var virtualNow = 0;
var timers = [];
var timerId = 0;
var timerSeq = 0;
function addTimer(fn, ms, args, repeat) {
  ms = Number(ms);
  if (!(ms >= 1 && ms <= 2147483647)) ms = 1;
  var t = { id: ++timerId, fn: fn, args: args, due: virtualNow + Math.floor(ms), seq: ++timerSeq, interval: repeat ? Math.floor(ms) : null };
  $push(timers, t);
  return t.id;
}
function clearTimer(id) {
  for (var i = 0; i < timers.length; i++) if (timers[i].id === id) { $splice(timers, i, 1); return; }
}
function nextTimer() {
  var best = null;
  for (var i = 0; i < timers.length; i++) {
    var t = timers[i];
    if (!best || t.due < best.due || (t.due === best.due && t.seq < best.seq)) best = t;
  }
  return best;
}

// The clock the program reads moves with virtual time too (#92): Date.now(),
// new Date(), performance.now() and console.time are ahead of the real
// clock by the time the timers skipped.
function clock() { return DateNow() + virtualNow; }

// The first rejection nothing handled, and the first exception a callback
// didn't catch (a timer's, or a task of the program's own, like a
// MessageChannel's handler): each ends the run, as in Node.
var unhandled = null;
var callbackError = null;
if (typeof hostAddEventListener === 'function') {
  ReflectApply(hostAddEventListener, global, ['unhandledrejection', function (e) {
    if (!unhandled) unhandled = { reason: e.reason };
    if (e.preventDefault) e.preventDefault();
  }]);
  ReflectApply(hostAddEventListener, global, ['error', function (e) {
    if (!callbackError) callbackError = { error: e.error, kind: 'callback' };
    if (e.preventDefault) e.preventDefault();
  }]);
}

// Network requests in flight (#92): the event loop waits for them, up to the time budget.
var pendingIO = 0;

// Messages the program posted on ports of its own (a MessageChannel), and how many of them the event loop
// has waited for: nothing orders their delivery with the runtime's own hops (on Linux, under Node, both hops
// can come first), so before ending the run it gives them a moment, once per batch posted.
var portPosts = 0, portPostsWaited = 0;
var PORT_GRACE_MS = 50;

// Run a function in a new task, once the current one's microtasks have run.
var hop = (function () {
  if (typeof HostMessageChannel === 'function') {
    var channel = new HostMessageChannel();
    var queue = [];
    channel.port1.onmessage = function () { var fn = queue[0]; $splice(queue, 0, 1); fn(); };
    var postToPort = uncurryThis(channel.port2.postMessage);
    return function (fn) { $push(queue, fn); postToPort(channel.port2, null); };
  }
  return typeof hostSetTimeout === 'function' ? function (fn) { hostSetTimeout(fn, 0); } : null;
})();

// After the script: let its microtasks run, then each timer that is due, and
// reply (done) when nothing is left, at the first uncaught exception or
// unhandled rejection, at a limit, or once the program called close().
function eventLoop(done) {
  var finish = function (err, kind) { done(arguments.length === 0 ? runResult() : runResult(err, kind)); };
  if (!hop) { finish(); return; }
  var check = function () {
    if (stopReason !== null) return finish();
    if (callbackError) return finish(callbackError.error, callbackError.kind);
    if (unhandled) return finish(unhandled.reason, 'promise');
    if (timeUp()) { stopReason = 'time'; return finish(); }
    if (closed) { finalStep(); return finish(); }
    var t = nextTimer();
    // While a request is in flight, virtual time doesn't run ahead of the real clock: wait for it.
    if (pendingIO > 0 && (!t || t.due > DateNow() - runStart)) {
      hostSetTimeout(tick, 4);
      return;
    }
    if (!t) {
      // A message to a port of the program's may still be on its way: its handler's steps and exception belong to the run.
      if (portPosts > portPostsWaited) {
        portPostsWaited = portPosts;
        hostSetTimeout(tick, PORT_GRACE_MS);
        return;
      }
      finalStep();
      return finish();
    }
    virtualNow = t.due;
    if (t.interval !== null) { t.due = virtualNow + t.interval; t.seq = ++timerSeq; }
    else clearTimer(t.id);
    nextLabel = t.interval !== null ? 'setInterval callback' : 'setTimeout callback';
    try {
      if (typeof t.fn === 'function') ReflectApply(t.fn, undefined, t.args);
    } catch (e) {
      nextLabel = null;
      return finish(e, 'callback');
    }
    nextLabel = null;
    tick();
  };
  // Two hops: one for the microtasks, one for the browser's unhandledrejection task.
  var tick = function () { hop(function () { hop(check); }); };
  tick();
}

// When callbacks ran after the script, the last step is the state after them all.
function finalStep() {
  if (snapshots.length <= scriptEndStep) return;
  var last = snapshots[snapshots.length - 1];
  try { going(); takeStep(last.line, null, true); } catch (e) { /* a limit */ }
}

// ── The globals the program sees ──

// Function.prototype.toString gives a function's own text, not its
// instrumented one (#47), and the runtime's functions the program can reach
// (setTimeout, console.log, toString itself) look like the browser's own.
var looksNative = new SafeWeakSet();
var sourceTextMap = new SafeMap();
function sourceTexts(texts) {
  var keys = ObjectKeys(texts);
  for (var i = 0; i < keys.length; i++) sourceTextMap.set(keys[i], texts[keys[i]]);
}
function sourceKey(text) {
  var h1 = 0xdeadbeef;
  var h2 = 0x41c6ce57;
  for (var i = 0; i < text.length; i++) {
    var c = $charCodeAt(text, i);
    h1 = Math.imul(h1 ^ c, 2654435761);
    h2 = Math.imul(h2 ^ c, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return text.length + ':' + (h2 >>> 0).toString(36) + (h1 >>> 0).toString(36);
}
var nativeLooking = function (fn) { looksNative.add(fn); return fn; };
define(Function.prototype, 'toString', nativeLooking(function toString() {
  if (looksNative.has(this)) return 'function ' + functionName(this) + '() { [native code] }';
  var text = functionToString(this);
  var original = sourceTextMap.get(sourceKey(text));
  return original === undefined ? text : original;
}));
var defineGlobal = function (name, value) { define(global, name, nativeLooking(value)); };

defineGlobal('setTimeout', function setTimeout(fn) { return addTimer(fn, arguments[1], $slice(arguments, 2), false); });
defineGlobal('setInterval', function setInterval(fn) { return addTimer(fn, arguments[1], $slice(arguments, 2), true); });
defineGlobal('clearTimeout', function clearTimeout(id) { clearTimer(id); });
defineGlobal('clearInterval', function clearInterval(id) { clearTimer(id); });
if (typeof hostQueueMicrotask === 'function') {
  defineGlobal('queueMicrotask', function queueMicrotask(fn) {
    hostQueueMicrotask(function () {
      nextLabel = 'queueMicrotask callback';
      try { fn(); } catch (e) { if (!callbackError) callbackError = { error: e, kind: 'callback' }; }
      nextLabel = null;
    });
  });
}
defineGlobal('close', function close() { closed = true; });

// The clock (#92).
var VirtualDate = new HostProxy(HostDate, {
  construct: function (target, args, newTarget) {
    return ReflectConstruct(HostDate, args.length === 0 ? [clock()] : args, newTarget === VirtualDate ? HostDate : newTarget);
  },
  apply: function () { return dateToString(new HostDate(clock())); },
});
define(HostDate, 'now', nativeLooking(function now() { return clock(); }));
define(DatePrototype, 'constructor', VirtualDate);
defineGlobal('Date', VirtualDate);
if (perfNow !== null) define(hostPerformance, 'now', nativeLooking(function now() { return perfNow(hostPerformance) + virtualNow; }));

// Proxies are drawn and printed as their targets (#88): each one's target is kept.
var proxyTargets = new SafeWeakMap();
var TrackedProxy = function Proxy(target, handler) {
  if (new.target === undefined) throw new TypeError("Constructor Proxy requires 'new'");
  var proxy = new HostProxy(target, handler);
  proxyTargets.set(proxy, target);
  return proxy;
};
define(TrackedProxy, 'revocable', nativeLooking(function revocable(target, handler) {
  var made = HostProxy.revocable(target, handler);
  proxyTargets.set(made.proxy, target);
  return { proxy: made.proxy, revoke: nativeLooking([function () { proxyTargets.set(made.proxy, null); made.revoke(); }][0]) };
}));
ObjectDefineProperty(TrackedProxy, 'prototype', { value: undefined });
defineGlobal('Proxy', TrackedProxy);

// Promises' states (#92), for the console: a promise made by Promise.resolve
// or Promise.reject, settled by its executor's resolve or reject, or seen
// settled by a then callback. (An async function's promise isn't seen until
// a then callback runs.)
var promiseStates = new SafeWeakMap();
function settle(p, rejected, value) { if (!promiseStates.has(p)) promiseStates.set(p, { rejected: rejected, value: value }); }
// Whether resolving with a value waits for it (a thenable): its then, found without running a getter.
function thenable(v) {
  if (v === null || (typeof v !== 'object' && typeof v !== 'function')) return false;
  if (proxyTargets.has(v)) return true;
  for (var o = v; o !== null; o = ObjectGetPrototypeOf(o)) {
    var d = ObjectGetOwnPropertyDescriptor(o, 'then');
    if (d) return !('value' in d) || typeof d.value === 'function';
  }
  return false;
}
var TrackedPromise;
var promiseStatics = new SafeMap();
var hostThis = function (receiver) { return receiver === TrackedPromise ? HostPromise : receiver; };
promiseStatics.set('resolve', nativeLooking(function resolve(value) {
  var p = ReflectApply(HostPromise.resolve, hostThis(this), [value]);
  if (p !== value && !thenable(value)) settle(p, false, value);
  return p;
}));
promiseStatics.set('reject', nativeLooking(function reject(reason) {
  var p = ReflectApply(HostPromise.reject, hostThis(this), [reason]);
  settle(p, true, reason);
  return p;
}));
$forEach(ObjectGetOwnPropertyNames(HostPromise), function (name) {
  var d = ObjectGetOwnPropertyDescriptor(HostPromise, name);
  if (promiseStatics.has(name) || !d || typeof d.value !== 'function') return;
  var hostStatic = d.value;
  // (Called on the global Promise, a static runs as on the browser's, so its promises are made as the browser makes them.)
  var wrapper = { m: function () { return ReflectApply(hostStatic, hostThis(this), arguments); } }.m;
  ObjectDefineProperty(wrapper, 'name', { value: name });
  promiseStatics.set(name, nativeLooking(wrapper));
});
TrackedPromise = new HostProxy(HostPromise, {
  construct: function (target, args, newTarget) {
    var executor = args[0];
    var made = null;
    var early = null;
    var once = false;
    var note = function (rejected, value) { if (made) settle(made, rejected, value); else early = { rejected: rejected, value: value }; };
    var promise = ReflectConstruct(HostPromise, typeof executor !== 'function' ? args : [function (resolve, reject) {
      var fns = [
        function (value) { if (!once) { once = true; if (!thenable(value)) note(false, value); } return resolve(value); },
        function (reason) { if (!once) { once = true; note(true, reason); } return reject(reason); },
      ];
      nativeLooking(fns[0]);
      nativeLooking(fns[1]);
      return ReflectApply(executor, undefined, fns);
    }], newTarget === TrackedPromise ? HostPromise : newTarget);
    made = promise;
    if (early) settle(promise, early.rejected, early.value);
    return promise;
  },
  get: function (target, key, receiver) {
    return promiseStatics.has(key) ? promiseStatics.get(key) : ReflectGet(target, key, receiver);
  },
});
define(HostPromise.prototype, 'then', nativeLooking(function then(onFulfilled, onRejected) {
  var p = this;
  return ReflectApply(hostThen, p, [
    typeof onFulfilled === 'function' ? function (value) { settle(p, false, value); return ReflectApply(onFulfilled, undefined, [value]); } : onFulfilled,
    typeof onRejected === 'function' ? function (reason) { settle(p, true, reason); return ReflectApply(onRejected, undefined, [reason]); } : onRejected,
  ]);
}));
defineGlobal('Promise', TrackedPromise);

// The program's posts on its own ports, counted for the event loop (portPosts). The runtime's hops post through
// the method as it was before this (uncurried in hop), so they aren't counted.
var HostMessagePort = global.MessagePort;
if (typeof HostMessagePort === 'function' && HostMessagePort.prototype && typeof HostMessagePort.prototype.postMessage === 'function') {
  var hostPortPost = HostMessagePort.prototype.postMessage;
  define(HostMessagePort.prototype, 'postMessage', nativeLooking({ postMessage: function (message) {
    portPosts++;
    return ReflectApply(hostPortPost, this, arguments);
  } }.postMessage));
}

// Requests in flight keep the event loop waiting (#92): fetch, and reading a response's body.
function trackIO(start) {
  pendingIO++;
  var settled = false;
  var done = function () { if (!settled) { settled = true; pendingIO--; } };
  var request;
  try { request = start(); } catch (e) { done(); throw e; }
  return new HostPromise(function (resolve, reject) {
    promiseThen(request, function (value) { done(); resolve(value); }, function (reason) { done(); reject(reason); });
  });
}
if (typeof hostFetch === 'function') {
  defineGlobal('fetch', function fetch(input) {
    var args = arguments;
    return trackIO(function () { return ReflectApply(hostFetch, global, args); });
  });
}
if (typeof HostResponse === 'function') {
  $forEach(['text', 'json', 'arrayBuffer', 'blob', 'formData', 'bytes'], function (name) {
    var d = ObjectGetOwnPropertyDescriptor(HostResponse.prototype, name);
    if (!d || typeof d.value !== 'function') return;
    var method = d.value;
    var wrapper = { m: function () { var self = this; var args = arguments; return trackIO(function () { return ReflectApply(method, self, args); }); } }.m;
    ObjectDefineProperty(wrapper, 'name', { value: name });
    define(HostResponse.prototype, name, nativeLooking(wrapper));
  });
}

// A DataCloneError quotes the function it couldn't clone: with its own text.
if (typeof hostStructuredClone === 'function') {
  var firstFunction = function (value, seen) {
    if (typeof value === 'function') return value;
    if (value === null || typeof value !== 'object' || seen.has(value)) return null;
    seen.add(value);
    var parts = [];
    var kind = builtinKind(value);
    if (kind === 'map') {
      var it = mapEntries(value);
      for (var e = mapIteratorNext(it); !e.done; e = mapIteratorNext(it)) { $push(parts, e.value[0]); $push(parts, e.value[1]); }
    } else if (kind === 'set') {
      var si = setValues(value);
      for (var v = setIteratorNext(si); !v.done; v = setIteratorNext(si)) $push(parts, v.value);
    } else {
      var keys = ObjectKeys(value);
      for (var k = 0; k < keys.length; k++) { var d = ObjectGetOwnPropertyDescriptor(value, keys[k]); if (d && 'value' in d) $push(parts, d.value); }
    }
    for (var i = 0; i < parts.length; i++) { var f = firstFunction(parts[i], seen); if (f) return f; }
    return null;
  };
  defineGlobal('structuredClone', function structuredClone(value) {
    try {
      return ReflectApply(hostStructuredClone, this, arguments);
    } catch (e) {
      var fn = e && e.name === 'DataCloneError' ? firstFunction(value, new SafeSet()) : null;
      if (fn) {
        try {
          // (The browser may shorten the text it quotes, so the quote is found by its start.)
          var message = String(e.message);
          var raw = functionToString(fn);
          var own = ReflectApply(Function.prototype.toString, fn, []);
          var start = $indexOf(message, $slice(raw, 0, 20));
          var end = StringPrototypeLastIndexOf(message, ' could not be cloned');
          if (raw !== own && start !== -1 && end > start) {
            ObjectDefineProperty(e, 'message', { value: $slice(message, 0, start) + own + $slice(message, end), writable: true, configurable: true, enumerable: false });
          }
        } catch (ignored) { /* leave the message */ }
      }
      throw e;
    }
  });
}

// ── Stack traces (#47) ──

// The program's line for each line of its script, and where its script is:
// a stack trace names the program's functions and lines (at add (main.js:3)),
// and leaves out the runtime's and the worker's frames. V8's
// Error.prepareStackTrace; other browsers keep their own stacks.
var programLineMap = null;
var programSite = null;
function programLines(map) {
  programLineMap = map;
  if (typeof Error.captureStackTrace !== 'function') return;
  var previous = Error.prepareStackTrace;
  var holder = {};
  Error.prepareStackTrace = function (e, sites) { return sites; };
  // (V8 makes the stack when it is first read: read it before putting prepareStackTrace back.)
  var sites;
  try { Error.captureStackTrace(holder, programLines); sites = holder.stack; } finally { Error.prepareStackTrace = previous; }
  if (!ArrayIsArray(sites) || !sites[0] || typeof sites[0].getLineNumber !== 'function') return;
  programSite = { base: sites[0].getLineNumber() - 1, file: sites[0].getFileName(), origin: sites[0].getEvalOrigin() };
  Error.prepareStackTrace = prepareStackTrace;
}
function prepareStackTrace(error, sites) {
  var header;
  try { header = errorToString(error); } catch (e) { header = 'Error'; }
  var out = header;
  for (var i = 0; i < sites.length; i++) {
    var site = sites[i];
    if (site.getFileName() !== programSite.file || site.getEvalOrigin() !== programSite.origin) continue;
    var line = programLineMap[site.getLineNumber() - programSite.base];
    if (!line) continue;
    var name = site.getFunctionName();
    out += '\n    at ' + (name ? (site.isConstructor() ? 'new ' : '') + name + ' (main.js:' + line + ')' : 'main.js:' + line);
  }
  return out;
}

// ── Console ──

// The program's console prints as Node does (inspect.ts). Each call's text
// becomes lines on its stream: log, info, debug, dir, table, count, group and
// time write to stdout; warn, error, trace and assert to stderr. Output past
// MAX_CONSOLE_LINES lines or MAX_CONSOLE_CHARS characters is cut off, and the
// run stops there (#91; JavaTutor and PyTutor stop at the same cap, #56).
${hn}
${On}
trackIterators(function (target, name, method) { define(target, name, nativeLooking(method)); });
__tutorFormat__.hooks.iteratorItems = iteratorItems;
__tutorFormat__.hooks.now = function () { return (perfNow !== null ? perfNow(hostPerformance) : DateNow()) + virtualNow; };
__tutorFormat__.hooks.promiseState = function (p) { return promiseStates.get(p); };
__tutorFormat__.hooks.proxyTarget = function (v) { return proxyTargets.has(v) ? proxyTargets.get(v) : undefined; };
function write(stream, text) {
  if (stopReason !== null) throw STOP;
  if (stream === 'stderr') stderrUsed = true;
  var lines = $split(String(text), '\n');
  for (var i = 0; i < lines.length; i++) writeLine(lines[i], stream, stream === 'stdout');
}
function writeLine(line, stream, printed, input) {
  // Output past the cap is cut off there, and the run stops (as JavaTutor's and PyTutor's, #56).
  if (consoleLines.length >= MAX_CONSOLE_LINES) stop('output');
  var room = MAX_CONSOLE_CHARS - outputChars, fits = line.length <= room;
  if (!fits) line = $slice(line, 0, room);
  outputChars += line.length;
  if (fits || room > 0) {
    $push(consoleLines, input && fits ? { text: line, stream: stream, input: input } : { text: line, stream: stream });
    if (printed) $push(stdout, line);
  }
  if (!fits) stop('outputChars');
}
var programConsole = __makeConsole__(write);
$forEach(ObjectKeys(programConsole), function (name) { if (typeof programConsole[name] === 'function') nativeLooking(programConsole[name]); });
define(global, 'console', programConsole);

// ── Dialogs (#163) ──

// prompt(), confirm() and alert() as a page has them, on the console: a
// dialog's text, then what the program gets, the next line of the stdin panel
// (as input, #32). None of it is console output, so none is in stdout. With
// no line left, prompt() and confirm() are cancelled.
var typedLines = $split($replace(${JSON.stringify(e)}, /\r\n?/g, '\n'), '\n');
if (typedLines[typedLines.length - 1] === '') $pop(typedLines);
var nextTyped = 0;
var CANCELLED = '(no input left: cancelled)';
function dialog(text, reads) {
  if (stopReason !== null) throw STOP;
  dialogUsed = true;
  var answer = !reads ? null : nextTyped < typedLines.length ? typedLines[nextTyped++] : null;
  var lines = $split(text, '\n');
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i];
    if (line !== '' && line[line.length - 1] === '\r') line = $slice(line, 0, -1);
    if (!reads || i < lines.length - 1) { writeLine(line, 'stdout', false); continue; }
    if (line !== '' && !$test(/\s$/, line)) line += ' ';
    var typed = answer === null ? CANCELLED : answer;
    writeLine(line + typed, 'stdout', false, [[line.length, line.length + typed.length]]);
  }
  return answer;
}
// (As a string argument is converted: toString() is called, and a symbol refused.)
var textOf = function (value) { return $concat('', value); };
defineGlobal('alert', function alert() { dialog(arguments.length ? textOf(arguments[0]) : '', false); });
defineGlobal('prompt', function prompt() {
  var text = arguments[0] === undefined ? '' : textOf(arguments[0]);
  var otherwise = arguments[1] === undefined ? '' : textOf(arguments[1]);
  var answer = dialog(text, true);
  // An empty line is Enter alone, which takes what the dialog starts with.
  return answer === '' ? otherwise : answer;
});
defineGlobal('confirm', function confirm() {
  var answer = dialog(arguments[0] === undefined ? '' : textOf(arguments[0]), true);
  return answer !== null && !$test(/^\s*(?:n|no|false|cancel)\s*$/i, answer);
});

// ── The functions the instrumented program calls ──

var exposed = {
  __capture__: capture, __condition__: condition, __pushFrame__: pushFrame, __popFrame__: popFrame,
  __leave__: leave, __suspend__: suspend, __resume__: resume, __thisReady__: thisReady, __loop__: loop,
  __endScript__: endScript, __setGlobals__: setGlobals, __privateNames__: privateNames,
  __programLines__: programLines, __sourceTexts__: sourceTexts, __scope__: scope, __at__: at, __reads__: reads,
  __enter__: enter, __entered__: entered, __delegate__: delegate, __awaiting__: awaiting,
};
$forEach(ObjectKeys(exposed), function (name) {
  ObjectDefineProperty(global, name, { value: exposed[name], writable: false, configurable: true, enumerable: false });
});

return { runResult: runResult, eventLoop: eventLoop, postable: postable };
})()`}function or(e,t){const r=t[0];if(r===e.length&&t.length===1)return e;const i=e.slice(0,r);for(let a=1;a<t.length;a++)i.push(t[a]);return i}function mn(e){if(e.type!=="result"||!("output"in e)||!e.output)return e;const{output:t,...r}=e;if(t.stdout.length!==r.snapshots.length)throw new Error("The engine's reply is damaged: its output doesn't match its steps");let i=[],a=[];const s=r.snapshots.map((n,l)=>{i=or(i,t.stdout[l]);const u=t.console?.[l];return u?(a=or(a,u),{...n,stdout:i,console:a}):(a=[],{...n,stdout:i})});return{...r,snapshots:s}}const gn=1e4,yn=`
    self.onmessage = function (e) {
      var data = e.data;
      if (!data || data.type !== 'run') return;
      var scope = self;
      var apply = Reflect.apply;
      var post = scope.postMessage;
      var load = scope.importScripts;
      var urls = scope.URL;
      var createURL = urls.createObjectURL;
      var revokeURL = urls.revokeObjectURL;
      var ScriptBlob = scope.Blob;
      var nonce = data.nonce;
      // A result is posted with each line of output once (the runtime's postable, #56).
      var postable = null;
      var reply = function (message) { apply(post, scope, [{ tutorReply: nonce, message: postable ? postable(message) : message }]); };

      var runtime;
      try {
        runtime = (0, eval)(data.runtime);
        postable = runtime.postable;
      } catch (err) {
        reply({ type: 'error', message: 'JSTutor could not start: ' + String(err) });
        return;
      }
      var url = apply(createURL, urls, [new ScriptBlob([data.program], { type: 'text/javascript' })]);
      try {
        apply(load, scope, [url]);
      } catch (err) {
        // The steps recorded before an uncaught exception (or a limit) are kept,
        // and the run ends there, as Node ends it.
        reply(runtime.runResult(err));
        return;
      } finally {
        apply(revokeURL, urls, [url]);
      }
      // The program's timers and promise callbacks run, and take steps, before the reply (#45).
      runtime.eventLoop(reply);
    };
  `;function vn(){const e=new Blob([yn],{type:"application/javascript"}),t=URL.createObjectURL(e),r=new Worker(t);return URL.revokeObjectURL(t),r}function bn(e,t){const r=e;return r&&typeof r=="object"&&r.tutorReply===t&&r.message?r.message:null}function xn(e,t=vn,r=gn){return new Promise(i=>{const a=t(),s=`${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`,n=setTimeout(()=>{a.terminate(),i({type:"error",message:`Execution timed out after ${r/1e3} seconds. Your code may contain an infinite loop.`})},r);a.onmessage=l=>{const u=bn(l.data,s);u&&(clearTimeout(n),a.terminate(),i(mn(u)))},a.onerror=l=>{clearTimeout(n),a.terminate(),i({type:"error",message:l.message||"An unknown error occurred in the worker."})},a.postMessage({type:"run",runtime:e.runtime,program:e.program,nonce:s})})}function Sn(e,t=""){let r;try{r=Ys(e)}catch(i){if(i instanceof st)return{reply:{type:"error",message:i.message,line:i.line}};const a=i instanceof Error?i.message:String(i),s=i?.loc;return{syntax:{message:a.replace(/ \(\d+:\d+\)$/,""),line:s?.line??null,column:s?.column??null}}}return{runtime:dn(t),program:r}}function kn(e){return new Promise(t=>{let r;try{const s=URL.createObjectURL(new Blob([e],{type:"application/javascript"}));r=new Worker(s),URL.revokeObjectURL(s)}catch{t(null);return}const i=s=>{clearTimeout(a),r.terminate(),t(s)},a=setTimeout(()=>i(null),1e3);r.onerror=s=>{s.preventDefault(),i(Qn(s))}})}function Qn(e){const t=/^(?:Uncaught )?SyntaxError: ([^]*)$/.exec(e.message??"");return t?{message:t[1],line:e.lineno||null,column:e.colno?e.colno-1:null}:null}function wn(e,t){const r=`SyntaxError: ${t.message}`,i=[`Uncaught ${r}`],a=t.line?e.split(`
`)[t.line-1]:void 0;return t.line&&i.push(`    at main.js:${t.line}${t.column!==null?`:${t.column+1}`:""}`),a!==void 0&&(i.push(a),t.column!==null&&i.push(a.slice(0,t.column).replace(/[^\t]/g," ")+"^")),{type:"result",snapshots:[],error:{kind:"compile",message:r,...t.line?{line:t.line,lines:[t.line]}:{},stderr:i.join(`
`)}}}async function Pn(e,t={}){const r=Sn(e,t.stdin);if("syntax"in r){const i=await(t.checkScript??kn)(e).catch(()=>null);return wn(e,i??r.syntax)}return"reply"in r?r.reply:xn(r,t.makeWorker,t.timeoutMs)}async function $n(e,t={}){return Pn(e,{stdin:t.stdin})}const _n=[{title:"Variables & Types",slug:"variables-types",category:"Basics",language:"js",code:`let num = 42;
let str = "hello";
let bool = true;
let nothing = null;
let undef = undefined;
console.log(num, str, bool, nothing, undef);`},{title:"For Loop",slug:"for-loop",category:"Basics",language:"js",code:`let sum = 0;
for (let i = 1; i <= 5; i++) {
  sum += i;
}
console.log("Sum:", sum);`},{title:"While Loop",slug:"while-loop",category:"Basics",language:"js",code:`let n = 1;
while (n < 100) {
  n = n * 2;
}
console.log(n);`},{title:"Conditionals",slug:"conditionals",category:"Basics",language:"js",code:`let age = 20;
let category;

if (age < 13) {
  category = "child";
} else if (age < 18) {
  category = "teenager";
} else {
  category = "adult";
}
console.log(category);`},{title:"Recursion (Factorial)",slug:"recursion-factorial",category:"Functions",language:"js",code:`function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

let result = factorial(5);
console.log("5! =", result);`},{title:"Closures",slug:"closures",category:"Functions",language:"js",code:`function makeCounter() {
  let count = 0;
  return function increment() {
    count++;
    return count;
  };
}

let counter = makeCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3`},{title:"Higher-Order Functions",slug:"higher-order-functions",category:"Functions",language:"js",code:`let numbers = [1, 2, 3, 4, 5];

let tripled = numbers.map(function(n) {
  return n * 3;
});

let evens = tripled.filter(function(n) {
  return n % 2 === 0;
});

console.log("tripled:", tripled);
console.log("evens:", evens);`},{title:"Linked List",slug:"linked-list",category:"Data Structures",language:"js",code:`function createNode(value, next) {
  return { value: value, next: next };
}

let list = null;
for (let i = 3; i >= 1; i--) {
  list = createNode(i, list);
}

// Traverse
let current = list;
while (current !== null) {
  console.log(current.value);
  current = current.next;
}`},{title:"Stack (Array)",slug:"stack-array",category:"Data Structures",language:"js",code:`let stack = [];

stack.push(10);
stack.push(20);
stack.push(30);
console.log("Stack:", stack);

let top = stack.pop();
console.log("Popped:", top);
console.log("Stack now:", stack);`},{title:"Objects & Methods",slug:"objects-methods",category:"Objects & Classes",language:"js",code:`let person = {
  name: "Alice",
  age: 25,
  greet: function() {
    return "Hi, I'm " + this.name;
  }
};

console.log(person.greet());
person.age = 26;
console.log(person.name, "is", person.age);`},{title:"Classes",slug:"classes",category:"Objects & Classes",language:"js",code:`class Animal {
  constructor(name, sound) {
    this.name = name;
    this.sound = sound;
  }
  speak() {
    return this.name + " says " + this.sound;
  }
}

let cat = new Animal("Cat", "meow");
let dog = new Animal("Dog", "woof");
console.log(cat.speak());
console.log(dog.speak());`}],lr={fetch:"This code makes network requests (fetch)",xhr:"This code uses XMLHttpRequest",webSocket:"This code opens WebSocket connections",eventSource:"This code opens a server connection (EventSource)",beacon:"This code sends data with navigator.sendBeacon",cookie:"This code accesses cookies",localStorage:"This code accesses localStorage",sessionStorage:"This code accesses sessionStorage",indexedDB:"This code accesses IndexedDB storage",eval:"This code uses dynamic eval()",function:"This code uses the Function constructor",computed:"This code reaches browser features by a computed name (such as self[name])",navigate:"This code may navigate the page",open:"This code may open new windows",import:"This code imports external scripts",worker:"This code starts web workers"},Tn=new Map([["fetch","fetch"],["XMLHttpRequest","xhr"],["WebSocket","webSocket"],["EventSource","eventSource"],["localStorage","localStorage"],["sessionStorage","sessionStorage"],["indexedDB","indexedDB"],["eval","eval"],["Function","function"],["open","open"],["importScripts","import"],["Worker","worker"],["SharedWorker","worker"]]),ur=new Set(["self","window","globalThis"]),Zn=[{pattern:/\bfetch\s*\(/,kind:"fetch"},{pattern:/\bXMLHttpRequest\b/,kind:"xhr"},{pattern:/\bWebSocket\b/,kind:"webSocket"},{pattern:/\bEventSource\b/,kind:"eventSource"},{pattern:/\bsendBeacon\b/,kind:"beacon"},{pattern:/\bdocument\.cookie\b/,kind:"cookie"},{pattern:/\blocalStorage\b/,kind:"localStorage"},{pattern:/\bsessionStorage\b/,kind:"sessionStorage"},{pattern:/\bindexedDB\b/,kind:"indexedDB"},{pattern:/\beval\s*\(/,kind:"eval"},{pattern:/\bFunction\s*\(|\bconstructor\s*\.\s*constructor\b/,kind:"function"},{pattern:/\b(?:self|window|globalThis)\s*\[/,kind:"computed"},{pattern:/\blocation\s*\.\s*(href|replace|assign)\b|\blocation\s*=(?![=>])/,kind:"navigate"},{pattern:/\bwindow\.open\s*\(/,kind:"open"},{pattern:/\bimportScripts\s*\(|\bimport\s*\(/,kind:"import"},{pattern:/\b(?:Shared)?Worker\s*\(/,kind:"worker"}];function En(e){let t;try{t=jn(At(e,{ecmaVersion:"latest",sourceType:"script"}))}catch{t=new Set(Zn.filter(({pattern:r})=>r.test(e)).map(({kind:r})=>r))}return Object.keys(lr).filter(r=>t.has(r)).map(r=>({level:"warning",message:lr[r]}))}function An(e){return e.type==="FunctionDeclaration"||e.type==="FunctionExpression"||e.type==="ArrowFunctionExpression"}function Ei(e){const t=[];for(const r of Object.values(e))if(Array.isArray(r))for(const i of r)i&&typeof i.type=="string"&&t.push(i);else r&&typeof r.type=="string"&&t.push(r);return t}function ne(e,t){if(e)switch(e.type){case"Identifier":t.add(e.name);break;case"ObjectPattern":for(const r of e.properties)ne(r.type==="RestElement"?r.argument:r.value,t);break;case"ArrayPattern":for(const r of e.elements)ne(r,t);break;case"AssignmentPattern":ne(e.left,t);break;case"RestElement":ne(e.argument,t);break}}function Le(e,t){if(!(An(e)||e.type==="ClassDeclaration"||e.type==="ClassExpression")){if(e.type==="VariableDeclaration"&&e.kind==="var")for(const r of e.declarations)ne(r.id,t);for(const r of Ei(e))Le(r,t)}}function me(e,t){for(const r of e)if(r.type==="VariableDeclaration"&&r.kind!=="var")for(const i of r.declarations)ne(i.id,t);else(r.type==="FunctionDeclaration"||r.type==="ClassDeclaration")&&r.id&&t.add(r.id.name)}function Cn(e){const t=new Set;switch(e.type){case"Program":return Le(e,t),me(e.body,t),t;case"FunctionDeclaration":case"FunctionExpression":case"ArrowFunctionExpression":for(const r of e.params)ne(r,t);return e.type==="FunctionExpression"&&e.id&&t.add(e.id.name),e.body.type==="BlockStatement"&&(Le(e.body,t),me(e.body.body,t)),t;case"StaticBlock":for(const r of e.body)Le(r,t);return me(e.body,t),t;case"BlockStatement":return me(e.body,t),t;case"SwitchStatement":return me(e.cases.flatMap(r=>r.consequent),t),t;case"ForStatement":case"ForInStatement":case"ForOfStatement":{const r=e.type==="ForStatement"?e.init:e.left;return r?.type!=="VariableDeclaration"||r.kind==="var"?null:(me([r],t),t)}case"CatchClause":return ne(e.param,t),t;case"ClassExpression":return e.id?(t.add(e.id.name),t):null}return null}function cr(e,t){for(let r=t;r;r=r.parent)if(r.names.has(e))return!0;return!1}function Qe(e){const t=e.property;return e.computed?t.type==="Literal"&&(typeof t.value=="string"||typeof t.value=="number")?String(t.value):t.type==="TemplateLiteral"&&t.expressions.length===0?t.quasis[0].value.cooked??null:null:t.type==="Identifier"?t.name:null}function jn(e){const t=new Set,r=(u,c)=>{if(u.type==="Identifier")return cr(u.name,c)?null:u.name;if(u.type!=="MemberExpression")return null;const p=r(u.object,c);return p!==null&&ur.has(p)?Qe(u):null},i=(u,c)=>r(u,c)==="location"||u.type==="MemberExpression"&&Qe(u)==="location"&&r(u.object,c)==="document",a=(u,c,p)=>{const h=Tn.get(u);h&&(h==="function"&&p?.type==="BinaryExpression"&&p.operator==="instanceof"&&p.right===c||h==="function"&&p?.type==="MemberExpression"&&p.object===c&&Qe(p)==="prototype"||t.add(h))},s=(u,c,p)=>{const h=Qe(u),O=r(u.object,p),f=r(u,p);if(f!==null?a(f,u,c):h===null&&O!==null&&ur.has(O)&&t.add("computed"),O==="navigator"&&h==="sendBeacon"&&t.add("beacon"),O==="document"&&h==="cookie"&&t.add("cookie"),(h==="href"||h==="replace"||h==="assign")&&i(u.object,p)&&t.add("navigate"),h==="constructor"&&u.object.type==="MemberExpression"){const y=Qe(u.object);(y==="constructor"||y==="prototype"&&r(u.object.object,p)==="Function")&&t.add("function")}},n=(u,c)=>{if(u)switch(u.type){case"Identifier":return;case"ObjectPattern":for(const p of u.properties)p.type==="RestElement"?n(p.argument,c):(p.computed&&l(p.key,p,c),n(p.value,c));return;case"ArrayPattern":for(const p of u.elements)n(p,c);return;case"AssignmentPattern":n(u.left,c),l(u.right,u,c);return;case"RestElement":n(u.argument,c);return;default:l(u,null,c)}},l=(u,c,p)=>{if(!u||typeof u.type!="string")return;const h=Cn(u),O=h?{names:h,parent:p}:p;switch(u.type){case"Identifier":cr(u.name,O)||a(u.name,u,c);return;case"MemberExpression":l(u.object,u,O),u.computed&&l(u.property,u,O),s(u,c,O);return;case"Property":case"MethodDefinition":case"PropertyDefinition":u.computed&&l(u.key,u,O),l(u.value,u,O);return;case"VariableDeclarator":n(u.id,O),l(u.init,u,O);return;case"FunctionDeclaration":case"FunctionExpression":case"ArrowFunctionExpression":for(const f of u.params)n(f,O);l(u.body,u,O);return;case"ClassDeclaration":case"ClassExpression":l(u.superClass,u,O),l(u.body,u,O);return;case"CatchClause":n(u.param,O),l(u.body,u,O);return;case"LabeledStatement":l(u.body,u,O);return;case"BreakStatement":case"ContinueStatement":case"MetaProperty":return;case"ImportExpression":t.add("import");break;case"AssignmentExpression":i(u.left,O)&&t.add("navigate");break}for(const f of Ei(u))l(f,u,O)};return l(e,null,null),t}const Xn={id:"js",displayName:"JavaScript",editorExtension:()=>Wa(),execute:$n,stdin:{reader:"prompt()",placeholder:"Type input here: each prompt() takes the next line, as if you typed it in the dialog. For confirm(), type yes or no."},examples:_n,sandboxCode:`// Write your code below!
let x = 1;`,analyzeCode:En,conditionBadges:!0,heapTypeConfig:{class:{label:"Object",variant:"warning"},classDefinition:{label:"Class",variant:"dark",empty:null}}};export{Xn as jsEngine};
