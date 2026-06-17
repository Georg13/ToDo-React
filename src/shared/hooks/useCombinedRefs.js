// Хука для использования более одного ref (Пока что ни где не приминяется)
const useCombinedRefs = (...refs) => {
    return (node) => {
        refs.forEach((ref) => {
            if(!ref) {
                return
            }

            if(typeof ref === 'function') {
                ref(node)
            } else {
                ref.current = node
            }
        })
    }
}

export default useCombinedRefs