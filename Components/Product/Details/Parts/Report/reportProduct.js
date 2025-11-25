function getReportProductHTML() {
    return `
    <div class="mt-2 flex items-center justify-between py-4 border-t border-gray-50">
        <div class="text-xs text-gray-500 font-medium">
            Ada masalah dengan produk ini?
        </div>
        
        <button onclick="openReportModal()" type="button" class="flex pr-4 items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-red-500 transition duration-200 group cursor-pointer">
            <svg class="w-4 h-4 fill-current text-gray-400 group-hover:text-red-500 transition duration-200" viewBox="0 0 24 24">
                <path fill-rule="evenodd" clip-rule="evenodd" d="m21.65 19.63-9-16a.77.77 0 0 0-1.3 0l-9 16A.74.74 0 0 0 3 20.74h18a.74.74 0 0 0 .65-1.11Zm-17.37-.39L12 5.52l7.72 13.72H4.28Zm6.97-8.75V14a.75.75 0 1 0 1.5 0v-3.51a.75.75 0 1 0-1.5 0Zm1.55 6.31a.8.8 0 1 1-1.6 0 .8.8 0 0 1 1.6 0Z"></path>
            </svg>
            Laporkan
        </button>
    </div>
    `;
}