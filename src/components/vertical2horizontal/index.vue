<template>
    <div class="box" v-observer:test.mod="observer">
        <div class="b1">
          <div class="b2">
            <slot></slot>
          </div>
        </div>
    </div>
</template>


<script lang="ts" setup>
const boxWidth = ref();
const boxHeight = ref();
const observer = (enentries:any, observer:any) => {
  const { width, height } = enentries[0].contentRect;
  boxWidth.value = `${width}px`;
  boxHeight.value = `${height}px`;
}
</script>

<style lang="scss" scoped>
.box{
  width: 100%;
  height: 100%;
  overflow: hidden;
  --width: v-bind(boxWidth);
  --height: v-bind(boxHeight);
  .b1{
    width: var(--height);
    height: var(--width);
    position: relative;
    transform-origin: left top;
    transform: translateY(var(--height)) rotate(-90deg);
    overflow: hidden scroll;
  }
  .b2{
    position: absolute;
    width: var(--width);
    height: var(--height);
    left: var(--height);
    top: 0;
    transform-origin: left top;
    transform: rotate((90deg));
  }
}
</style>
