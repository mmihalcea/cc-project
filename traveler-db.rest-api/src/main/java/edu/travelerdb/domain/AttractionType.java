package edu.travelerdb.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import static jakarta.persistence.GenerationType.IDENTITY;

@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table
@Getter
@Setter
public class AttractionType {

    @Id
    @GeneratedValue(strategy = IDENTITY)
    private Integer id;


    @Column(nullable = false)
    private String name;

}
