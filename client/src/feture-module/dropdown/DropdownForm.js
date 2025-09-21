import React, { Fragment, useState } from 'react'

const DropdownForm = () => {
    const [ selected, setSelected ] = useState( "" )
    const [ list, setList ] = useState( [] )

    const handleSubmit = () => {
        if ( !selected ) return
        setList( ( prevLists ) => {
            const lastGroup = prevLists[ prevLists.length - 1 ]

            if ( lastGroup && lastGroup.option === selected ) {
                return [
                    ...prevLists.slice( 0, -1 ),
                    { ...lastGroup, items: [ ...lastGroup.items, selected ] }
                ]
            } else {
                return [ ...prevLists, { option: selected, items: [ selected ] } ];
            }
        } )
    }

    //main return  
    return (
        <div>
            <div style={ { padding: "20px" } }>
                <select value={ selected } onChange={ ( e ) => setSelected( e.target.value ) }>
                    <option value={ "" } disabled>select</option>
                    <option value={ "Head" }>Head</option>
                    <option value={ "Tails" }>Tails</option>
                </select>
            </div>
            <button onClick={ handleSubmit }>submit </button>

            <div className='parent_blk' style={ { marginTop: "20px" , display:"flex"} }>

                { list.map( ( group, index ) => (
                    <Fragment>
                        <div key={ index } className='main_card_blk' style={ { marginBottom: "20px" } }>
                            <strong >
                                { group.option }:{ "" }
                            </strong >
                            <div className='litem_class' style={ { paddingLeft: "20px" } }>
                                { group.items.map( ( item, i ) => (
                                    <div key={ i }>
                                        { item }
                                    </div>
                                ) ) }
                            </div>
                        </div>
                    </Fragment>

                ) ) }
            </div>
        </div>
    )
}

export default DropdownForm
