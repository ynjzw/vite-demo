<script setup>

import moment from 'moment'
import { DataSet, Timeline } from 'vis-timeline/standalone'
import { onMounted, ref } from 'vue'
import '../../node_modules/moment/dist/locale/zh-cn.js'
import '../../node_modules/vis-timeline/styles/vis-timeline-graph2d.min.css'

const timelineContainer = ref(null)
const visible = ref(false)
const pdfVisible = ref(false)

onMounted(() => {
  // 事件
  const itemsData = [
    { id: 'qs', content: '', start: '2021-2-15', group: '权属', className: 'diamond-qs' },
    { id: 'ly', content: '', start: '2021-09-01', group: '利用', className: 'diamond-ly' },
    { id: 'zs', content: '', start: '2022-07-01', group: '征收', className: 'diamond-zs' },
    { id: 'xg', content: '', start: '2023-09-01', group: '详规', className: 'diamond-xg' },
  ]

  // 分组
  const groupsData = [
    { id: '权属', content: '权属', className: 'group-diamond' },
    { id: '利用', content: '利用', className: 'group-diamond' },
    { id: '征收', content: '征收', className: 'group-diamond' },
    { id: '详规', content: '详规', className: 'group-diamond' },
  ]

  const items = new DataSet(itemsData)
  const groups = new DataSet(groupsData)

  const options = {
    start: new Date(2021, 1, 1),
    orientation: 'bottom',
    showCurrentTime: true,
    zoomable: false,
    moveable: true,
    stack: false,
    margin: {
      item: 20,
      axis: 20,
    },
    type: 'box',
    showMajorLabels: true,
    dataAttributes: 'all',
    locale: 'zh-cn',
    moment (date) {
      return moment(date).utc()
    },
  }

  const timeline = new Timeline(timelineContainer.value, items, groups, options)

  timeline.on('select', (props) => {
    if (props.items.includes('qs')) {
      return pdfVisible.value = true
    }
    if (props.items.length > 0) {
      visible.value = true
    }
  })
})
</script>

<template>
  <div
    ref="timelineContainer"
    class="timeline-container"
  ></div>
  <!-- 详情弹框 -->
  <div
    v-if="visible"
    class="timeline-popup"
  >
    <div class="timeline-popup-header">
      <div>详情</div>
      
    </div>
    <div class="timeline-popup-content">
      <div>农转用批文号：浙土字</div>
      <div>农转用总面积：133.56公顷</div>
      <div>重叠面积：22.13公顷</div>
    </div>
  </div>
</template>
<style>
.timeline-container {
  width: 1000px;
  height: 300px;
  border: 1px solid lightgray;
  border-radius: 4px;
}
</style>