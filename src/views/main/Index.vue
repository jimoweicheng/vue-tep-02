<template>
  <div class="test_box">
    <Vertical2horizontal>
      <div class="list">
        <div class="item" v-for="(item,index) in list" :key="index">{{ item }}</div>
      </div>
    </Vertical2horizontal>
  </div>
</template>

<script lang="ts" setup>
const size = 100;
const arr = [];
for(let i = 0; i < size; i++) {
  arr.push(i)
}
const list = ref(arr);
</script>

<style lang="scss" scoped>
.test_box{
  width: 400px;
  height: 200px;
  border: 1px solid #000;
  .list{
    display: flex;
    .item{
      width: 200px;
      height: 200px;
      line-height: 200px;
      text-align: center;
      flex-shrink: 0;
    }
  }
}
</style>