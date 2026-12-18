export default class duskItemSheet extends ItemSheet {  
    get template () {
        return "systems/Dusk/templates/sheets/${this.item.data.type}-sheet.html"
    }
}