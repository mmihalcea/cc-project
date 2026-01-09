package edu.travelerdb.domain;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import static jakarta.persistence.GenerationType.IDENTITY;


@Entity
@NoArgsConstructor
@Getter
@Setter
public class County {

    @Id
    @GeneratedValue(strategy = IDENTITY)
    private Integer id;
    private String name;

    public County(Integer id) {
        this.id = id;
    }

}
