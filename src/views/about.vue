<template>
  <div>
    <div id="mynetwork" style="height: 400px;"></div>
  </div>
</template>

<script>
import vis from 'vis'
import moment from 'moment';
// 需要引入下方这个文件
import  "../../node_modules/moment/dist/locale/zh-cn.js";
import { DataSet } from 'vis-data'; // 为timeline提供双向数据绑定，加快渲染速度
import { Timeline } from "vis-timeline";

export default {
  data() {
    return {
      nodes: new vis.DataSet([
        { id: 'Node 1', label: 'Node 1' , start: '2023-01-01',shape:'image',image:'https://picsum.photos/200'},
        { id: 'Node 2', label: 'Node 2' , start: '2023-01-01',shape:'square'},
        { id: 3, label: 'Node 3', start: '2023-01-01' },
        { id: 4, label: 'Node 4' , start: '2023-01-01'},
        { id: 5, label: 'Node 5' , start: '2023-01-01'}
      ]),
      nodes1: new vis.DataSet([
        { id: 'Node 1', label: 'Node 1' , start: '2023-01-02',shape:'circle'},
        { id: 'Node 2', label: 'Node 2' , start: '2023-01-02',shape:'square'},
        { id: 3, label: 'Node 3', start: '2023-01-02' },
        { id: 4, label: 'Node 4' , start: '2023-01-02'},
        { id: 5, label: 'Node 5' , start: '2023-01-02'}
      ]),
      edges: new vis.DataSet([
        { from: 'Node 1', to: 3 ,color:'red',label:'A to B'},
        { from: 'Node 1', to: 'Node 2' ,color:'red'},
        { from: 'Node 2', to: 4 ,color:'red'},
        { from: 'Node 2', to: 5 ,color:'red'}
      ]),
      options: {
        edges: {
          arrows: 'to',
          color: 'yellow'
        },
      }
    };
  },
  mounted() {
    this.initNetwork();
    
  },
  methods: {
    initNetwork() {
      const container = document.getElementById('mynetwork');
      const data = {
        nodes: this.nodes,
        edges: this.edges
      };
      this.network = new vis.Network(container, data, this.options);
    }
  }
}
</script>

<style>
#timeline {
  width: 100%;
  height: 400px;
  border: 1px solid #ddd;
}
</style>