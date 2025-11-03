<script>
    export default {
        name: 'Modal',
        data() {
            return {
            isVisible: false,
            };
    },
    methods: {
        open() {
            this.isVisible = true;
        },
        close() {
            this.isVisible = false;
            this.$emit('close'); // Emitting the 'close' event
        },
    },
};
</script>

<template>
  
    <div v-if="isVisible" class="modal-mask">
        <div class="modal-wrapper">
            <div class="modal-container">
                <div class="modal-header">
                <slot name="header"></slot>
                </div>
                <div class="modal-body">
                <slot name="body"></slot>
                </div>
                <div class="modal-footer">
                <slot name="footer"></slot>
                </div>
            </div>
        </div>
    </div>

</template>

<style scoped lang="scss">
.modal-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
}

.modal-wrapper {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.modal-container {
  background: white;
  padding: 20px;
  border-radius: 4px;
  max-width: 500px;
  width: 100%;
}

.modal-header {
  font-size: 1.5rem;
  font-weight: bold;
}

.modal-body {
  margin-top: 15px;
  margin-bottom: 15px;
}

.modal-footer {
  text-align: right;
}
</style>