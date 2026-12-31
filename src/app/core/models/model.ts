export interface Model{
    id: number,
    name: string,
    provider:string,
    type: string,
    contextWindow: number,
    inputPrice: number,
    outputPrice: number,
    releasedAt: Date,
    status: string,
    openWeights: boolean,
    description: string
}