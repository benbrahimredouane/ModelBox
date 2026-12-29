export interface Model{
    id: number,
    name: String,
    provider:String,
    type: String,
    contextWindow: number,
    inputPrice: number,
    outputPrice: number,
    releasedAt: Date,
    status: String,
    openWeights: boolean,
    description: String
}